## Samasya

**Theek ek lot chhodo taaki aakhri bill sabse jaldi poora ho.**

```text
Input   Output
3       9 2
2 6 1
3 2 4
```

Lot 2 ke bina weighing minute 2 aur 3 par khatam hoti hai, aur bills minute 5 aur 9 par. Baaki do choices isse late hain.

## Samasya samjho

- Farida kabhi rukti nahi, isliye lot `k` tak weighing `k` tak ke `a` ke sum par poori hoti hai.
- Gopal tabhi rukta hai jab agla lot abhi weigh nahi hua.
- Chhode hue lot ka `a` aur `b` dono hat jaate hain.

> **Note:** Har drop ko simulate karke dekhna bahut slow hai, isliye finishing minute ka formula chahiye.

## Hal tak pahuncho

### Example 1: beech me ek slow lot

a = 1, 5, 1 aur b = 1, 5, 1 lo. Split values 1 + 7 = 8, 6 + 6 = 12 aur 7 + 1 = 8 hain. Finish 12 hai. Lot 2 hatane par 2 wala split chala jaata hai: lot 1 se 8 - 5 = 3 aur lot 3 se 8 - 5 = 3, to finish 3 hai.

**Kyun ye example?** Isse dikhta hai ki lot hatane par left aur right ke splits alag amount se badalte hain.

### Brute force

Har chhode gaye lot ke liye dono traders ko dobara chalao. 100000 lots par ye karib 10^10 steps hain.

### Optimal

Gopal ke aakhri rukne wale point, maan lo lot `k`, ke baad wo bina ruke likhta hai. Isliye finish `k` tak `a` ka sum aur `k` se `b` ka sum hai, aur asli finish aisi sabse badi value hai. Lot `j` hatao: `k < j` wale har split se `b[j]` ghatta hai, `k > j` wale se `a[j]`, aur split `j` gayab ho jaata hai. Left ka running maximum aur right ka stored maximum har drop ko ek step me de dete hain.

## Code likho

Input padho, `skipOne` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:weigh-write-skip-one-lot-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse lamba lot chhod dena. Wo us hisse ke bahar ho sakta hai jo finish tay karta hai.

**Do stage wali line me finish wo sabse achha point hai jahan pehle worker se doosre par jaate hain.**

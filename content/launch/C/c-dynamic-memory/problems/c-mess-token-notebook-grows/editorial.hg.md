## Samasya

**Bina fixed size wali notebook mein token kaise jodte ho?**

```text
Input                Output
2                    5 8 3 1 150
2 5 10 20 30 40 50   0 0 0 0 0
4 0
```

`first = 2` ke saath capacity 2 hai, teesre token par 4, paanchve par 8. Yaani teen calls, aur sum 150.

## Samasya samjho

- `size` tokens ki ginti hai, `cap` jagahon ki.
- Calls ki ginti batati hai ki tumne sirf zaroorat par badhaya ya nahi.

> **Note:** khaali book ka pointer `NULL` hai, jo `resize` le leta hai.

## Hal tak pahuncho

### Example 1: pehla size teen

`first = 3` aur tokens 4, 1, 6, 9 lo. Book khaali hai aur bhari bhi, kyunki `size` aur `cap` dono 0 hain, to `resize` 3 jagah deta hai. Teen tokens andar jaate hain. Chauthe par `size` phir `cap` ke barabar hai, to capacity 6 ho jaati hai. Ant mein size 4, capacity 6 aur do calls.

**Kyun ye example?** isme dono tarah ka badhna dikhta hai, pehla aur double wala.

### Brute force

Har baar block ek jagah lamba karo. Jawab sahi hai, par har call saare purane tokens copy kar sakti hai, to zyada tokens mehenge padte hain.

### Optimal

Likhne se pehle jagah check karo. `size == cap` ho to nayi capacity chuno, utne integers ke bytes ke saath `resize` call karo, aur lautaya hua pointer rakho, kyunki block hil sakta hai aur tab purana address bekaar hai. Purane tokens saath aate hain. Double karne se `n` tokens par sirf lagbhag `log n` calls hoti hain aur kul copy `n` ke aas paas rehti hai.

## Code likho

Input padho, `add_token` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: lautaya pointer save na karna, ya har token par badhana.

**Bhari yaani `size == cap`; tab double karo.**

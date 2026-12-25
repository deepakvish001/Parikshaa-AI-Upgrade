## Samasya

**Pehle `k` success kaise ikattha karein aur sahi waqt par haar kaise maanein?**

```text
Input    Output
3 3 2    ok 2
p        8 4
p
p
3 ok 8
1 ok 4
2 ok 6
```

Entry 3 aur 1 events 1 aur 2 par success hoti hain, isliye result usi order mein `8 4` hai. Teesri haan der se aati hai.

## Samasya samjho

- Success values aane ke order mein rehti hain; failure reasons entries ke order mein.
- Ek failure zyada hote hi faisla ho jaata hai, chahe baaki pending hon.
- `k = 0` aur `k > n` ka faisla kisi entry ko dekhne se pehle ho jaata hai.

> **Note:** array shared hota hai, to resolve ke baad push karne se caller ka array badal jaata hai.

## Hal tak pahuncho

### Example 1: wapas na aane wala point

Chaar auditions aur `k = 3` lo. Sirf ek inkaar sah sakte ho. Doosra audition mana karta hai: theek hai, teen aur haan bol sakte hain. Phir chautha mana karta hai. Do inkaar ek se zyada hain, isliye promise abhi reject hota hai, entry 2 aur 4 ke reasons ke saath, chahe 1 aur 3 ne kuch na kaha ho.

**Kyun ye example?** isse dikhta hai ki limit `n - k` inkaar hai, `n` nahi.

### Brute force

Har event ke baad saari fulfilled aur rejected entries dobara ikattha karo aur ginti dono limits se milao. 1000 entries aur 2000 events par ye 2000000 steps hain, aur aane ka order phir bhi yaad rakhna padta hai.

### Optimal

`spare = n - k` nikalo. Success par value push karo aur length `k` hote hi resolve. Failure par reason uske index par rakho, gino, aur ginti `spare` se aage jaaye to holes hata kar reject karo. Settle hote hi laga flag baad ke saare handlers rok deta hai.

## Code likho

Input padho, `firstK` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: ye sochna ki promise ek hi baar settle hota hai to flag nahi chahiye; promise safe hai, array nahi.

**Ek baar faisla karo, phir jo de diya usse mat chhedo.**

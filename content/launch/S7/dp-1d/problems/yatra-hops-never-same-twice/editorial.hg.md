## Samasya

**1, 2 ya 3 ki chhalaangon se halt n tak ka sabse sasta raasta, jahan lagataar do chhalaangein barabar na hon.**

```text
Input         Output
6             11
9 1 9 1 9 1
```

Saste halts 2, 4 aur 6 ke liye 2 ki chhalaang teen baar chahiye, jo allowed nahi. Best allowed raasta, jaise halts 2, 3 aur 6, 11 ka hai.

## Samasya samjho

- `fee[i]` halt `i` par sone ki keemat hai.
- Ek chhalaang 1, 2 ya 3 halts ki hai.
- Lagataar do din alag lambai chahiye.

> **Note:** Aakhri halt ki fee hamesha deni padti hai.

## Hal tak pahuncho

### Example 1: andar aane ka sasta raasta hamesha best nahi

Fees 1, 1, 1, 100 lo. Halt 3 tak 3 ki ek chhalaang 1 rupaye ki hai, aur 1 phir 2 ki chhalaang 2 rupaye ki. 3 ke baad dobara 3 nahi, par 1 chal sakte ho, halt 4 par 101. Baaki choices bhi aise hi milaayi jaati hain, aur 1 phir 3 se bhi halt 4 par 101 aata hai.

**Kyun ye example?** Isse dikhta hai ki aakhri chhalaang tay karti hai ki aage kya ho sakta hai, isliye har halt par ek number kaafi nahi.

### Brute force

Har allowed series try karo aur sabse sasti rakho. Series exponential badhti hain, 100000 halts namumkin hain.

### Optimal

Ek hi halt par khade do raaston ko aage alag cheezein allowed ho sakti hain, agar unki aakhri chhalaang alag hai. To state me halt ke saath aakhri lambai bhi rakho. `cost[i][d]` halt `i` par sone tak ka sabse sasta kharcha hai jab aakhri chhalaang `d` thi. Wo halt `i - d` se aaya, jahan usse pehli chhalaang koi doosri lambai `e` thi. Do allowed kharchon me chhota lo aur `fee[i]` jodo. Shuruaat me halt 0 par teeno values 0 hain, to pehli chhalaang kuch bhi ho sakti hai. Jawab halt `n` par teeno me sabse chhota hai.

## Code likho

Input padho, `cheapestYatra` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:yatra-hops-never-same-twice-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har halt par sirf sabse sasta kharcha aur uski chhalaang rakhna, jisse thoda mehnga par aage behtar raasta kho jaata hai.

**Jab niyam tumhari pichhli chaal dekhta hai, to wo chaal state me daalo.**

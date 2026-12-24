## Samasya

**Photos ko zyada se zyada `k` raaton me aise kaato ki sabse lambi raat sabse chhoti ho.**

```text
Input         Output
6 3           13
4 2 5 3 6 1
```

13 ki limit par raatein hain 4 aur 2, phir 5 aur 3, phir 6 aur 1, yaani teen raatein. 12 ki limit par greedy bharne me paanch raatein lagti hain, isliye jawab 13 hai.

## Samasya samjho

- Ek raat paas paas wali photos ka block hai; order badal nahi sakte.
- Raat ki cost uska sum plus sabse badi photo hai, yaani sabse badi photo do baar ginti hai.
- `k` se kam raatein lena allowed hai.

> **Note:** Akeli photo bhi apne size ka double leti hai, isliye sabse badi photo ke double se chhoti koi limit nahi chalegi.

## Hal tak pahuncho

### Example 1: photos ka ek chhota din

Photos 3, 3, 8, 2 aur 2 raatein lo. 12 ki limit par pehli raat me 3 aur 3 (cost 9). 8 jodne par cost 22, isliye 8 se doosri raat; 2 jodne par 18. Teen raatein, zyada hain. 18 ki limit par 8 aur 2 saath aate hain aur do raatein lagti hain.

**Kyun ye example?** Isse dikhta hai ki ek badi photo apni poori raat ki cost badal deti hai.

### Brute force

Har photo ginti aur raat ginti ke liye aakhri raat ka har start try karo. Ye karib `k · n²` steps hain, 100000 photos ke liye bahut slow.

### Optimal

Agar raatein limit `T` me fit hoti hain, to har badi limit me bhi hongi, isliye `T` par binary search kar sakte hain. Fixed `T` ke liye agli photo jodte jao jab tak sum plus sabse badi `T` ke andar rahe, warna nayi raat kholo. Greedy bharna best hai kyunki photo jodne se raat kabhi sasti nahi hoti, to raat der se khatam karne par baaki raaton ka kaam kam hota hai. Raatein gino aur `k` se milao.

## Code likho

Input padho, `longestNight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phone-photos-backup-in-nights-run]]

Time complexity O(n log S), S is the total upload time hai aur extra space O(1) besides the input hai.

Aam galti: saada sum se search karke aakhir me sabse badi photo jodna. Tab cuts galat jagah padte hain. Total do billion se bhi upar jaata hai, isliye 64-bit numbers lo.

**Jab jawab ek limit ho aur badi limit hamesha aasaan ho, to limit par search karo aur greedy se check karo.**

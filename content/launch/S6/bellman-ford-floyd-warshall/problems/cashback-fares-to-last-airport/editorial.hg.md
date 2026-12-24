## Samasya

**Airport 1 se airport n tak ka sabse chhota total net fare nikaalo, jab kuch fares negative hain.**

```text
Input    Output
4 4      6
2 4 4
1 2 5
1 3 8
3 2 -6
```

Route 1, 3, 2, 4 me pehle 8, phir -6, phir 4 lagta hai, total 6. Ye seedha dikhne wale route 1, 2, 4 se sasta hai jo 9 ka hai.

## Samasya samjho

- Flight one-way hai, aur uska net fare negative ho sakta hai.
- Koi round trip paise nahi deta, to sabse saste trip ko kisi airport par do baar jaane ki zaroorat nahi.
- Negative total bhi normal jawab hai.

> **Note:** "Sabse paas wala pehle" wala tareeka airport ko chunte hi final kar deta hai. Baad me mili negative flight use phir bhi sasta kar sakti hai, isliye wo tareeka galat fare de sakta hai.

## Hal tak pahuncho

### Example 1: der se pahunchne wala cashback

3 airports lo: 1 se 2 ka fare 3, 1 se 3 ka 6, aur 3 se 2 ka -5. Pehle airport 2 ka fare 3 lagta hai. Phir 3 tak 6 me pahunchte hain, aur 3 wali flight airport 2 ko fare 1 deti hai.

**Kyun ye example?** Airport 2 ka fare tab sudharta hai jab wo pehle hi sasta lag raha tha, aur yahi trap hai.

### Brute force

Har wo route chalo jo koi airport repeat nahi karta aur n par khatam hone wala sabse sasta rakho. Is par bharosa karna aasaan hai, par routes ki ginti factorial jaisi badhti hai, 500 airports ke liye bahut zyada.

### Optimal

best[1] = 0 rakho aur baaki sab unknown. Ek pass me har flight u se v dekho, aur agar best[u] + w chhota ho to best[v] ko utna kar do. k-ve pass ke baad har airport kam se kam k flights wale apne sabse saste trip jitna achha hota hai. Sabse saste trip me zyada se zyada n - 1 flights hain, to n - 1 passes kaafi hain. Kisi pass me kuch na badle to ruk jao.

## Code likho

Input padho, `cheapestFare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cashback-fares-to-last-airport-run]]

Time complexity O(n · m) hai aur extra space O(n + m) hai.

Aam galti: unknown fare se relax karna. Sirf un airports se relax karo jahan pahunch chuke ho, warna bada "infinity" minus cashback asli fare jaisa dikhta hai.

**Negative edges hon to airports ko ek ek karke final mat karo, sab kuch baar baar relax karo.**

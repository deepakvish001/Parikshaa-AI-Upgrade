## Samasya

**Har log ko uski apni setting do taaki saari doorian milkar sabse kam hon.**

```text
Input         Output
1             1 0
2 1 3         26.50949055
1
2
0.5 0
0.9 0
2 0.2 0.02
2 0.5 0.125
```

Run 0 ko setting 0 thodi zyada pasand hai, par run 1 ko uski zaroorat hai: uske bina run 1 51.806 door hai. Isliye run 0 hat jaata hai.

## Samasya samjho

- Har setting theek ek run use karta hai.
- Sab runs ka sum maayne rakhta hai, ye nahi ki koi ek run kitna achha baithta hai.
- Logarithm isliye liya kyunki loss factors se ghatta hai; warna shuru ke kuch steps hi sab tay kar dete.

> **Note:** Doorian shuru se sahi thi. Achhe numbers kaam nahi aate jab unse kiya chunaav aage ki nahi sochta.

## Hal tak pahuncho

### Example 1: teen runs ki table

Doorian: run 0 ke paas 1, 2, 9; run 1 ke paas 1, 5, 9; run 2 ke paas 4, 3, 5. Pehle aao pehle pao se 1 + 5 + 5 = 11. Run 0 ko setting 1 aur run 1 ko setting 0 do to sum 2 + 1 + 5 = 8 hai.

**Kyun ye example?** Run 0 hatne par sirf 1 khota hai aur run 1 ko 4 ka faayda hota hai.

### Brute force

Settings ke saare kram aazmao. 12 runs par ek case mein ye 479 million kram hain.

### Optimal

Runs ko kram se lo. Baad ke runs kya kar sakte hain ye sirf is par tika hai ki kaunsi settings ja chuki hain, is par nahi ki kisne li. Isliye ja chuki settings ke har set ke liye bacha hua sabse chhota sum rakho, poore set se khaali set tak: 4096 sets, har ek mein 12 koshish. Phir aage chalo aur wo sabse chhoti setting lo jo best sum banaye rakhe.

## Code likho

Input padho, `match_runs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(2^k k + k^2 T) hai aur extra space O(2^k + k T) hai.

Aam galti: Poori table ka sabse paas wala jod pehle lena. Ab kram se farq nahi padta, par aakhri jod phir bhi bahut bura ho sakta hai.

**Jab chunaav ek doosre se cheezein chheente hon, to poore plans ko milao, akele steps ko nahi.**

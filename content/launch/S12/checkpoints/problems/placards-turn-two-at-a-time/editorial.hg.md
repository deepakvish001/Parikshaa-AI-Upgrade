## Samasya

**Placards ki ek row ko kam se kam double turns se doosri row banao, ya -1 batao.**

```text
Input   Output
5       4
GWWWW
WWWWG
```

Shuru me sirf pehla placard green hai, aur aakhir me sirf aakhri wala. Chaar steps us fark ko chaaron gaps ke paar le jaate hain.

## Samasya samjho

- Har seat `G` ya `W` dikhati hai.
- Step ke liye do padosiyon ka colour same hona chahiye, aur dono badalte hain.
- Jawab 2.5 billion tak ja sakta hai, isliye 64 bits chahiye.

> **Note:** Har step ek odd seat aur ek even seat ko chhoota hai, aur yahi baat kaam aati hai.

## Hal tak pahuncho

### Example 1: do marks ka chalna

`now = GGG` aur `want = GWW` lo. Beech wali seat ko ulta padho: `now` 1 0 1 hai aur `want` 1 1 0. Marks seats 1, 3 par hain aur chahiye seats 1, 2 par. Ek mark ek seat chalta hai, to jawab 1 hai: aakhri do placards palto.

**Kyun ye example?** Isse dikhta hai ki jo double badlaav lagta hai, wo nayi reading me ek chhoti si chaal hai.

### Brute force

Jitni rows ban sakti hain unhe ek-ek step karke dhoondho. Rows bahut zyada ho sakti hain, isliye ye sirf 20 seats tak chalta hai.

### Optimal

Even jagah (2, 4, ...) wali seats ka matlab ulta karo. Ab `GG` jodi do alag marks dikhti hai, aur use palatna unhe swap karna hai. Yaani ek step ek mark ko ek seat khaali jagah me le jaata hai. Marks ki ginti kabhi nahi badalti: agar wo alag hai to -1 print karo. Marks ko ek doosre ko paar karne ki zaroorat nahi, isliye sabse sasta tarika unhe order me match karta hai. Cost har gap se guzarne wale marks ki ginti hai, yaani running balance ki absolute value.

## Code likho

Input padho, `minSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:placards-turn-two-at-a-time-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: seedhe green placards ki ginti milana. Ek step us ginti ko 2 se badalta hai, to usse kuch pata nahi chalta.

**Jab ek move do padosiyon ko saath badle, to har doosri jagah ko ulta padh kar dekho.**

## Samasya

**Sabse kam shuruaati paisa nikaalo jisse koi raasta poora ho.**

```text
Input      Output
2 3 10     7
-2 -1 -1
9 -12 -3
```

9 wala raasta hamesha fail hota hai, kyunki 10 ka batua 12 aur phir 3 nahi de sakta. Right, right, down wale raaste ko 2, 1, 1 aur 3 ke liye 7 chahiye.

## Samasya samjho

- Paisa har town par badalta hai, pehle aur aakhri par bhi.
- Batue me `cap` se zyada kabhi nahi.
- Shuruaat 0 se `cap` tak, aur `-1` matlab koi shuruaat kaam nahi karti.

> **Note:** Limit se upar ki kamaai gayab ho jaati hai, to ameer town aage ke `cap` se bade kharch ko nahi bhar sakta.

## Hal tak pahuncho

### Example 1: ameer town aur uske baad bada bill

`cap` 10 ho aur raaste ke changes 30 phir -12 hon, to safe lagta hai. Par pehle town ke baad uske paas sirf 10 hain, aur 12 zyada hai. Kisi bhi shuruaat se fail.

**Kyun ye example?** Isse dikhta hai ki limit ek achhe dikhne wale raaste ko bhi khatam kar sakti hai.

### Brute force

Har raasta try karo aur chalkar uski sabse chhoti shuruaat dhoondho. 300 by 300 map me raaste bahut zyada hain.

### Optimal

Aakhir se chalo. `need` kisi town par pahunchte waqt zaroori sabse kam paisa hai. Town ke baad use agle do towns me se chhoti need chahiye, aur aakhri town par 0. Phir `need = max(0, after - change)`. `cap` se upar paisa kho jaata hai, to town ke baad ki need `cap` se badi nahi ho sakti, warna raasta band. Pehle wali need bhi `cap` se badi nahi. Needs ki ek row kaafi hai.

## Code likho

Input padho, `startMoney` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:road-trip-wallet-with-limit-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: ye bhoolna ki `cap` se upar need matlab impossible, aur use `cap` tak kaat dena.

**Jab sawaal ho ki kam se kam kitne se shuru karein, to grid ko aakhir se bharo.**

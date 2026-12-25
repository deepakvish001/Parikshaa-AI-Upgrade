## Samasya

**Numbers ko left-right wale niyam se lagao, phir do parchiyon ke beech ke dhaage gino.**

```text
Input               Output
6 4                 2
50 30 70 20 40 60   4
20 40               0
20 60               1
70 70
30 50
```

20 se 40 ka raasta 20, 30, 40 hai, yaani 2 dhaage. 20 se 60 ka raasta sabse upar wali parchi 50 se jaata hai aur 4 dhaage lagte hain.

## Samasya samjho

- Board arrival ke order me bana binary search tree hai, bina kisi balancing ke.
- Sorted arrival se `n` parchiyon ki ek line banti hai.
- Doori `a` ki depth plus `b` ki depth minus milne wali parchi ki depth ka double hai.

> **Note:** Pehli nazar me mushkil tree banana hai, usse sawaal poochhna nahi.

## Hal tak pahuncho

### Example 1: naye ke upar kaun

Parchiyan 40, 10, 80 lagi hain aur 25 aata hai. Uska theek chhota number 10 aur theek bada 40 hai. Dono me baad wala 10 hai, to 25 parchi 10 ke right me latakta hai.

**Kyun ye example?** Value ke dono padosi parent ho sakte hain. Kaunsi taraf jagah khaali hai, ye sirf arrival time batata hai.

### Brute force

Har nayi parchi aur har sawaal ke liye upar se neeche chalo. Sorted arrival par ye lagbhag n²/2 hai, karib do billion steps.

### Optimal

Jab parchi aati hai, uske value wale dono padosi upar se ek hi raaste par hote hain, aur jo gehra hai, yaani baad me laga, usi ki taraf khaali hai. To parent dono padosiyon me baad wala hai. Unhe pane ke liye saari parchiyan value se sorted linked list me rakho. Aakhri arrival se pehle tak parchiyan nikaalo: nikaalte waqt list ke dono padosi wahi hain jo aane par maujood the. Ab parent child se pehle aata hai, to depth ek pass me milti hai. Binary lifting har sawaal ki milne wali parchi lagbhag 16 steps me deti hai.

## Code likho

Input padho, `threadSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-token-slips-threads-betwe-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: dono parchiyon se ek-ek dhaaga upar chadhna. Sahi hai, par lambi line par bahut slow.

**Search tree ko padosiyon se banao, neeche chalkar nahi.**

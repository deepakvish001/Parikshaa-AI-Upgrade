## Samasya

**Aise stalls chuno ki har ek ka zyada se zyada ek chuna padosi ho, kamaai sabse zyada ho aur machines sabse kam.**

```text
Input         Output
6             24 4
4 9 4 7 7 1
1 2 2 1 5
```

Stall 2, 4, 5 aur 6 se 4 machines me 24 milta hai. Stall 1 nahi jud sakta, kyunki tab stall 2 ke do padosi machine wale ho jaate aur wo jam ho jaata. Koi safe choice isse zyada nahi kamati.

## Samasya samjho

- Raaste ek tree banate hain, aur `parent[i]` hamesha `i` se chhota hai.
- Ek machine ki ek padosi machine chal sakti hai, do kabhi nahi.
- Barabar total me kam machines jeetti hain, isliye 0 wale stalls khaali rehte hain.

> **Note:** Parents ke number chhote hain, isliye stall n se stall 1 tak chalne par har child apne parent se pehle poora ho jaata hai.

## Hal tak pahuncho

### Example 1: teen ki ek line

4, 6 aur 5 value wale stalls ki line lo. Teeno lene par beech wala jam ho jaata. Stall 2 aur 3 se 11, stall 1 aur 3 se 9, aur stall 1 aur 2 se 10 milta hai. To jawab 11, 2 machines se.

**Kyun ye example?** Isse dikhta hai ki padosi dono chune ja sakte hain, isliye kabhi do padosi na lene wala aam niyam yahan galat hai.

### Brute force

Stalls ke saare sets aazmao aur jam wale phenk do. Sets 2 ki power n hote hain, 100000 stalls ke liye naamumkin.

### Optimal

Har stall ke teen natije rakho: machine nahi, machine par koi chuna child nahi, machine aur ek chuna child. Machine nahi ho to har child apna sabse achha deta hai. Machine ho to har child apna bina machine wala natija deta hai. Ek chuna child lene ke liye children ka sabse bada gain `alone - off` jodo. Parent sirf us child se jodi bana sakta hai jiska koi chuna child nahi. Har natija (total, minus machines) rakho aur maximum lo.

## Code likho

Input padho, `placeMachines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-card-machines-no-crowded-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: stall ko aise child se jodna jo pehle se jodi me hai. Tab teen ki chain banti hai aur beech wali machine jam hoti hai.

**Tree DP me state batata hai ki node apne parent ko ab kya karne deta hai.**

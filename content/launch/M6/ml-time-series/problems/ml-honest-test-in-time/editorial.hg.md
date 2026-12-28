## Samasya

**Kai dinon se beeta samay dobara khelo, chaar simple rules ko pata dinon ke scale se score do, aur sabse achha batao.**

```text
Input                     Output
1                         1 1.7500000 0.7500000 1.5000000 2.6250000
8 2 4 2 2
10 20 14 24 16 30 18 28
```

Rule 1 ke scores 1 aur 0.5 hain, isliye ant mein 0.75. Baaki teeno 1 se upar rehte hain, aur rule 1 jeetta hai.

## Samasya samjho

- Shuffle kiya hua test rule ko future se seekhne deta. Yahan pata din hamesha pehle aate hain.
- Scale ki koi unit nahi, isliye rounds aur alag cinema bhi milaaye ja sakte hain.
- 0 ke scale se divide nahi ho sakta; wo round har rule ke liye hat jaata hai.

> **Note:** Rule 1 ka score bhi 1 se upar ho sakta hai: uske andaze naye dinon par jaanche jaate hain, jabki scale purane dinon ka hai.

## Hal tak pahuncho

### Example 1: din 3 par ek round

Tickets 6, 10, 8, 14, 10, season 1, first 3, ahead 2. Pata kadam 4 aur 2 hain, isliye scale 3 hai. 6, 10, 8 ka mean 8 hai, isliye rule 2 ki galti 6 aur 2, average 4, aur score 4 / 3 = 1.33. Rule 3 har din 1 chadhta hai: 9 aur 10 kehta hai, galti 5 aur 0, score 2.5 / 3 = 0.83.

**Kyun ye example?** Isse dikhta hai ki 8 se 14 ka bada kadam scale mein nahi hai, kyunki wo tab chhupa tha.

### Brute force

Har round mein mean aur scale dobara nikalo. 50,000 rounds par ye ek billion se zyada jod hain.

### Optimal

Dono numbers series ki shuruaat ke sum hain, isliye do running sums inhe saare rounds ke liye dete hain. Phir ek table banao jisme row `e` aur column `j` mein din number `e + j` ho. Asli values aur andaze indexing se milte hain, row par mean round ki galti hai, aur scales se divide karne par saare scores.

## Code likho

Input padho, `honest_test` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + rounds · ahead) hai aur extra space O(n + rounds · ahead) hai.

Aam galti: Har andaze wale din se ek season peeche jaana. `ahead` season se lamba ho to wo din bhi chhupa hai, aur rule itna achha dikhta hai jitna ho hi nahi sakta.

**Score par bharosa karne se pehle uske har number se poocho: kya ye us shaam pata tha?**

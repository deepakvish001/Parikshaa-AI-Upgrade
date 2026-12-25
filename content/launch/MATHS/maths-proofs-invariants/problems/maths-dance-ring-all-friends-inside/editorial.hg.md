## Samasya

**Doston ki aisi ring batao jisme uske kam se kam ek member ke saare dost hon.**

```text
Input   Output
5 6     3
1 2     3 4 5
2 3
3 1
3 4
4 5
5 3
```

Chain 1, 2, 3, 4, 5 aur nahi badh sakti, kyunki 5 sirf 4 aur 3 ko jaanta hai. 3 par band karne se ring 3, 4, 5 banti hai, jisme 5 ke dono dost hain.

## Samasya samjho

- Input ki har line ek dosti hai, aur wo dono taraf chalti hai.
- Ring me ek aisa member chahiye jiski poori friend list andar ho.
- Kai rings sahi ho sakti hain; koi bhi chalegi.

> **Note:** Har kisi ke 2 ya zyada dost hain, isliye aisi ring hamesha hoti hai aur namumkin case nahi hai.

## Hal tak pahuncho

### Example 1: ek diagonal wala square

4 log lo, joden 1-2, 2-3, 3-4, 4-1 aur 1-3. 1 se shuru karke 2, 3 aur 4 par jao. Person 4 ke dost 3 aur 1 hain, aur dono chain me hain. Sabse pehle wala 1 hai, to ring 1, 2, 3, 4 hai aur person 4 ki shart poori hai.

**Kyun ye example?** Diagonal ek chhoti ring 1, 2, 3 deta hai, jisme person 1 aur 3 ka dost 4 abhi bhi bahar hai.

### Brute force

Har bina repeat wali chain aazmao aur har band chain ko jaancho. Chains ki ginti factorial jaisi badhti hai, isliye ye bahut kam logon par hi chalta hai.

### Optimal

Poochho ki kis insaan ke saare dost ring me hona pakka ho sakta hai. Aisi chain lo jo aur nahi badh sakti. Uske aakhri insaan ka koi dost bahar nahi, warna chain badh jaati. Uske kam se kam 2 dost hain, to unme sabse pehle wala kam se kam 2 jagah peeche hai. Chain wahan se kaato aur band karo: ring me 3 ya zyada log hain aur aakhri wale ke saare dost. Har friend list me ek pointer rakhkar chain badhao, taaki har list ek hi baar padhi jaaye.

## Code likho

Input padho, `danceRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-dance-ring-all-friends-i-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: chain rukne se pehle hi, pehla purana dost dikhte hi ring band kar dena.

**Jo path aur nahi badh sakta, uska end dekho; uske saare padosi path par hain.**

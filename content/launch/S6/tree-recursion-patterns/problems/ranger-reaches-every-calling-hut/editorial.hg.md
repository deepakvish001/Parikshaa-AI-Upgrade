## Samasya

**Gate se shuru karke har call wale hut tak pahunchne ki kam se kam walks batao.**

```text
Input         Output
6             6
0 0 0 1 0 1
```

Chaar trails call tak jaati hain. Sabko jaana aur lautna 8 hota hai. Aakhri raaste se, jo 2 trail neeche hai, wo nahi lautti, to 6.

## Samasya samjho

- `1` matlab call, `0` matlab shaant hut.
- Shaant hut bhi call ke raaste me ho sakta hai.
- Wo kahin bhi ruk sakti hai.

> **Note:** Jis branch me koi call nahi, usme wo kabhi nahi jaati.

## Hal tak pahuncho

### Example 1: ek paas ka call aur ek gehra call

`0 1 0 -1 -1 1` lo. Left hut 1 trail neeche call karta hai. Right hut shaant hai par uska child 2 trail neeche call karta hai. Teen trails zaroori hain. Double 6, minus 2 se 4: left jao, lauto, phir gehre hut par jaakar ruko.

**Kyun ye example?** Isse dikhta hai ki sabse gehre call par khatam karna kyon sahi hai.

### Brute force

Har trail ke neeche ke poore hisse me call dhoondo. Sahi hai, par 10000 huts ki line me lagbhag 50 million steps lagte hain.

### Optimal

Trail tabhi zaroori hai jab uske neeche kisi hut ne call kiya ho. Har zaroori trail neeche jaani padti hai, aur wapas bhi, siwaay us raaste ke jo aakhri hut tak jaata hai. Bachat us raaste ki lambai hai, isliye sabse gehre call ko ant banao. Ek recursion batata hai ki side me call hai ya nahi, zaroori trails jodta hai aur call ki sabse badi depth rakhta hai.

## Code likho

Input padho, `shortestRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ranger-reaches-every-calling-h-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: zaroori trails double karke bhool jaana ki aakhri raasta wapas nahi chalna.

**Zaroorat ko double karo, phir sabse lamba raasta bachao.**

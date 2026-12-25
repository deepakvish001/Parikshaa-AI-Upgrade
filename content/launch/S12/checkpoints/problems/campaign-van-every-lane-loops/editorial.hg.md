## Samasya

**Wo sabse chhota walk batao, jiska shuru aur ant kuch bhi ho, jo aise kasbe ki har gali cover kare jiske loops koi gali share nahi karte.**

```text
Input    Output
6 6      49
1 2 3
2 3 4
3 4 2
4 1 6
3 5 20
1 6 7
```

Chauraahe 1, 3, 5 aur 6 odd hain. Sire 5 aur 6 par hon to sirf 1 aur 3 theek karne hain, unke beech 7 lambai ka raasta dobara chal kar.

## Samasya samjho

- Har gali ek baar, ya zyada se zyada do baar chalti hai.
- Double galiyan badalti hain ki kaunse chauraahe odd hain.
- Walk me do odd chauraahe (uske sire) ya koi nahi hota.

> **Note:** Ye band chakkar nahi hai: dono sire kahin bhi ho sakte hain, aur unhe chunna bhi sawaal ka hissa hai.

## Hal tak pahuncho

### Example 1: do pooch wala chaukor

Sab sides 2 wala chaukor, aur do aamne-saamne kono par 5 lambai ki ek-ek pooch. Kone odd hain, pooch ke sire bhi. Walk pooch ke siron par shuru aur khatam karo. Do konon ke liye chaukor ki do sides dobara chalni hain, yaani 4 aur.

**Kyun ye example?** Loop me konon ke beech do raaste hain, aur walk unme se sirf ek dobara chalta hai.

### Brute force

(chauraaha, chali galiyon ka set) par search. Ye exponential hai, lagbhag 12 galiyon tak hi chalta hai.

### Optimal

Di hui double galiyon ke saath walk tabhi banta hai jab sirf uske do siron ki degree odd ho. DFS tree lo. Pul wali gali tabhi double hoti hai jab uske neeche kharab chauraahon ki ginti odd ho, aur ye sirf degrees aur neeche ke siron (0, 1, 2) par depend karta hai. Loop me chuno ki pehli gali double hai ya nahi; phir har agli beech wale chauraahe se tay ho jaati hai. To loop par (use hue sire, abhi ka bit) state wala DP chalao aur nateeja upar wale chauraahe me merge karo. Root par 2 sire lo.

## Code likho

Input padho, `shortestRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:campaign-van-every-lane-loops-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: loop ki do parity choices me se ek hi dekhna, ya dono sire ek hi branch me mana kar dena.

**Cactus me har loop bas ek azaad bit hai.**

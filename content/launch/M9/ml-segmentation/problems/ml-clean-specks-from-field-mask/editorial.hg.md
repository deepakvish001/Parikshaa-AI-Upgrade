## Samasya

**Diye hue element, anchor aur bahar ki value ke saath mask par erosion aur dilation ki string chalao.**

```text
Input              Output
2                  01100
2 5 1 2 0 0 0 ED   00000
01101              0000
00100              0100
11                 0010
3 4 2 2 0 1 0 D
0000
0010
0000
10
01
```

Pehli row mein sirf padosiyon ki jodi do cells wale element ko jagah de sakti hai, isliye opening ke baad wahi jodi bachti hai.

## Samasya samjho

- Erosion ko element ke saare 1 wale cells chahiye, dilation ko bas ek.
- Bahar ki value har step se pehle wahi rehti hai; koi step use nahi badalta.
- Har step pichhle step ka poora bana result padhta hai.

> **Note:** Anchor 0 wale cell par ho to dilation asli pixel ko khaali chhod sakta hai. Ye theek hai: tab element shape ko khiskata bhi hai.

## Hal tak pahuncho

### Example 1: gate ka khamba

Mask row 0 1 1 1 0, element 1 1, anchor baayein cell par, bahar 0. Erosion deta hai 0 1 1 0 0: pixel tab bachta hai jab daayan padosi 1 ho. Phir dilation har 1 aur uske daayein padosi ko paint karta hai: 0 1 1 1 0, yaani purani row.

**Kyun ye example?** Dono steps mein daayan padosi padhne par 1 1 1 0 0 milta, yaani khamba khisak jaata.

### Brute force

Har pixel ko har element cell se jaancho. 400,000 pixels, 195 cells aur 4 steps par ye 300 million se zyada jaanch hain, Python loop ke liye bahut zyada.

### Optimal

Loops ko palat do. Ek element cell ke liye saare pixels utni hi doori par dekhte hain, isliye poora sawaal mask ki ek khiski hui copy hai. Mask ke chaaron taraf bahar ki value lagao, har 1 wale cell ke liye ek slice lo, aur slices ko AND ya OR se jodo. Python ka loop sirf kuch element cells par chalta hai.

## Code likho

Input padho, `clean_mask` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps * H * W * k) hai, tez array steps mein; k 1 wale khaano ki ginti hai. Aur extra space O(H * W) hai.

Aam galti: Dono steps mein ek hi khiskaav lagana. Symmetric element is galti ko chhupa deta hai; L shape ya kone ka anchor nahi chhupata.

**Har element cell ke liye poora mask ek baar khiskao, har pixel ke liye element nahi.**

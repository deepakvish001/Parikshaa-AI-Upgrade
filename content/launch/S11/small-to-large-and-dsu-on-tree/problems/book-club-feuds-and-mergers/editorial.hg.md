## Samasya

**Clubs ke beech feud declarations aur merge requests ki stream ka jawab do, har ek ko accept ya reject karo.**

```text
Input   Output
4 6     YYNYNN
1 1 2
2 2 3
2 3 1
2 3 4
2 4 1
1 4 2
```

Sample 1 me feud readers 1 aur 2 ke beech hai. Reader 3, reader 2 se judta hai, to 3 aur 1 ki request mana hoti hai. Phir reader 4 unse judta hai aur usi wajah se mana hota hai.

## Samasya samjho

- Feud do clubs ka hota hai, to baad me aane wala har member use paata hai.
- Reject hua event kuch nahi badalta.
- Wahi feud dobara declare karna accept hota hai aur kuch naya nahi jodta.

> **Note:** Kisi club ka khud se feud kabhi nahi ho sakta, kyunki feud wale do clubs kabhi merge nahi hote.

## Hal tak pahuncho

### Example 1: ek feud jo saath chalta hai

5 readers lo. 1 aur 5 ke beech feud declare karo, phir 5 ko 4 se merge karo. Ab club 1 ke set me 4 aur 5 ka naya root hona chahiye. Baad me 1 aur 4 ki request use ek lookup me pakadti hai aur mana ho jaati hai.

**Kyun ye example?** Isse dikhta hai ki feud ki dono taraf update karni hai, sirf merge hue club ki nahi.

### Brute force

Saare feud pairs rakho aur har merge request par har ek ko check karo. Karib 25000 feuds aur 25000 requests par ye 600 million se zyada checks hain.

### Optimal

DSU lagao. Har root par un roots ka set rakho jinse uska feud hai, to request ek lookup hai aur mana karne me aur kuch kharch nahi. Do clubs merge karne ke liye har club ka weight rakho: uske members ne jitne accepted feud events me hissa liya. Halke club `y` ke dushman bhaari club `x` me le jao: har dushman ke set se `y` hatao aur `x` daalo, aur dushman ko `x` ke set me daalo. Set kabhi apne club ke weight se bada nahi hota, aur move hua club kam se kam do guna weight wale club ke andar pahunchta hai, to har feud karib 16 baar hi chalta hai.

## Code likho

Input padho, `answerEvents` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:book-club-feuds-and-mergers-run]]

Time complexity O(q log q · α(n)) hai aur extra space O(n + q) hai.

Aam galti: readers ki ginti dekh kar tay karna ki kaunsi taraf move ho. Chhote club ke paas bahut bada dushman set ho sakta hai.

**Groups ke beech ka rishta groups par hi rakho, aur halki list ko bhaari me merge karo.**

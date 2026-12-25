## Samasya

**Har badlav ke beech batao ki diye gaye minute par kitne ghoomne wale stands gold dikhate hain.**

```text
Input     Output
7         1
1 4 1 2   2
3 2       0
1 3 0 1   1
3 6
3 4
2 1
3 6
```

Minute 6 par pehle stand ka remainder 2 hai, jo uske gold hisse me hai, aur doosre ka remainder 0 hai. To jawab 2 hai.

## Samasya samjho

- Stand tab gold hai jab `s ≤ t mod p < s + d` ho.
- Sawaalon ke minute kram me nahi hain, to time ko ek taraf se sweep nahi kar sakte.
- Hataya hua stand ab gina nahi jaata.

> **Note:** Akela ek tareeka fail hota hai. Chhote period par saare minute likhna mehenga hai, aur bahut stands hon to sabko jaanchna mehenga hai.

## Hal tak pahuncho

### Example 1: ek chhota aur ek lamba stand

Ek stand p = 2, s = 1, d = 1 ka lo aur ek p = 1000, s = 0, d = 3 ka. Chhota wala period 2 ki table ke remainder 1 me 1 jodta hai. Lamba wala minute 0, 1000, 2000 par +1 aur 3, 1003, 2003 par -1 rakhta hai. Minute 1001 par table 1 deti hai aur prefix sum 1, to jawab 2 hai.

**Kyun ye example?** Isme dono tareeke saath dikhte hain, aur jawab unka jod hai.

### Brute force

Stands ki list rakho aur har sawaal par har stand jaancho. 20000 stands aur 20000 sawaalon par ye 400 million remainders hain.

### Optimal

Border 300 rakho. `p ≤ 300` wala stand period p ke har gold remainder me 1 jodta hai, zyada se zyada 300 cells. Lambe period wale stand ke minute 100000 tak zyada se zyada 334 gold hisse hote hain. Har shuruat par +1 aur har ant ke just baad -1 rakho, aur 512 minutes ke har block ka sum rakho. Sawaal har chhote period se ek cell padhta hai aur lambe walon ke liye ek prefix sum leta hai. Hatana wahi kaam -1 se hai.

## Code likho

Input padho, `goldCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turning-stands-gold-face-count-run]]

Time complexity O(e · √T), T = 10^5 hai aur extra space O(e + T) hai.

Aam galti: hisse minute 100000 se pehle rok dena, ya sirf chhote stands ko hatana.

**Chhote period remainder se rakho, bade period poore likh do.**

## Samasya

**Dono families ki saari jodiyon ke saajhe shuruaati letters jodo.**

```text
Input   Output
3 4     12
anu
anil
bina
ani
bittu
anu
chotu
```

Chaaron groom names `anu`, `anil` aur `bina` ke saath 5, 2, 5 aur 0 points laate hain, kul 12.

## Samasya samjho

- Jodi ke points common shuruaat ki length hain, kahin bhi milte letters ki ginti nahi.
- Har aadmi gina jaata hai, naam dobara ho tab bhi.
- Total 32-bit number ki hadd paar kar sakta hai.

> **Note:** Jo jodi `k` pehle letters share karti hai wo trie ke `k` saajhe nodes se guzarti hai. To har node par use 1 point milta hai.

## Hal tak pahuncho

### Example 1: ek side do naam aur doosri side do naam

Bride names `tina` aur `titu` hain, groom names `tim` aur `ria`. Node `t` aur `ti` se 2-2 bride names guzarte hain. `tim` ko `t` par 2 aur `ti` par 2 milte hain, aur kisi bride name me `tim` nahi, to 4. `ria` ko 0. Total 4.

**Kyun ye example?** Isse dikhta hai ki points level-level jod sakte hain, naamon ki jodiyan banaye bina.

### Brute force

Saari jodiyan letter-letter milao. Dono side 30000 naam hon to 90 crore jodiyan, bahut slow.

### Optimal

Bride names trie me daalo aur har node par gino ki kitne guzarte hain. Har groom name par neeche chalo aur har pahunche node ka count jodte jao, jab tak koi letter na mile. In sab ka sum jawab hai. Har naam ke liye ek hi walk.

## Code likho

Input padho, `sharedLetters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-families-shared-name-start-run]]

Time complexity O(total letters) hai aur extra space O(total letters) hai.

Aam galti: total ke liye 32-bit integer lena. Lambe same naamon me ye 2 billion se bahut aage jaata hai.

**"Har jodi ke liye" ko "har trie node se kitne guzarte hain" bana do.**

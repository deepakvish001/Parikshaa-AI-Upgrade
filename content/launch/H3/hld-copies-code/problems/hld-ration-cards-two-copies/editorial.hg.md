## Samasya

**Har change ke baad hashes ka tree sahi rakho, aur usse kam sawaalon me alag cards dhoondho.**

```text
Input        Output
9            194258972 194258972
4            cards -
roots        asked 1
both 1 20    cards 2
compare      asked 4
block 2 35   cards -
compare      asked 1
fix 2        117523148 117523148
compare
roots
```

4 me se sirf card 2 alag hai. Neeche ka raasta root, right half, leaf hai, aur 4 hashes use dikha dete hain.

## Samasya samjho

- Leaf ek card ke liye hai, aur baaki har part apne neeche ke saare cards ke liye.
- Badla hua card sirf root tak ke apne raaste ke hashes badalta hai.
- Same hash apne neeche ke saare cards ki khoj ek saath khatam karta hai.

> **Note:** 4 cards par tree kuch nahi bachata. 1024 cards aur ek fark par wo 1024 ki jagah zyada se zyada 21 hashes maangta hai.

## Hal tak pahuncho

### Example 1: 8 cards me ek fark

Maano card 5 alag hai, yaani part 13. 1 maango: alag. 2 maango: same, isliye 3 alag. 6 maango: alag, isliye 7 maango: same. 12 maango: same, isliye 13 alag. Wo leaf hai: card 5. Kul 5 hashes.

**Kyun ye example?** Isme dono bachat dikhti hain: 3 aur 13 kabhi maange nahi gaye, aur 2 ya 7 ke neeche kuch nahi maanga.

### Brute force

Har card ka hash bhejo. Cards wahi milte hain, par har baar `size` hashes lagte hain, us din bhi jab kuch galat nahi hai.

### Optimal

Hashes ek list me rakho jisme `p` ke halves `2p` aur `2p + 1` hain. `put` leaf set karta hai aur phir uske upar ka har part theek karta hai, 1 tak. Khoj ek level ke un parts ko rakhti hai jo alag hain, aur unse agla level banati hai. Left right se pehle aata hai, isliye cards sorted nikalte hain.

## Code likho

Ek `Copy` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log size) per put; O(d log size) per compare with d differing cards hai aur extra space O(size) hai.

Aam galti: Leaf ke theek upar wala part hi theek karna. Tab root waisa hi rehta hai, aur root se shuru hone wala compare do alag copies ko same bata deta hai.

**Same hash poore hisse chhodne deta hai, isliye keemat fark ki ginti se chalti hai, list ki lambai se nahi.**

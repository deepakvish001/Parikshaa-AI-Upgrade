## Samasya

**Batao ki tree ke dono aadhe hisse ek doosre ki mirror image hain ya nahi.**

```text
Input                           Output
13                              1
5 3 3 6 2 2 6 -1 -1 4 -1 -1 4
```

Top phool 5 ke neeche 3 petals wale do phool hain. Left 3 ke neeche 6 phir 2, right 3 ke neeche 2 phir 6, aur 4 wale andar ki taraf hain.

## Samasya samjho

- Har number ek phool ke petals ki ginti hai.
- Aaine me left branch right branch ban jaati hai.
- Shape aur ginti dono milni chahiye.

> **Note:** Top phool mirror line par hai, to uski apni ginti kuch bhi ho sakti hai.

## Hal tak pahuncho

### Example 1: andar aur bahar ke phool

`9 4 4 -1 1 1` lo. 4 petals wale do phool pehli jodi banate hain. Left wale ka koi left phool nahi aur right wale ka koi right phool nahi, to bahari jodi dono taraf khali hai. Left wale ke right me 1 hai aur right wale ke left me 1, to andar wali jodi match hai. Jawab 1.

**Kyun ye example?** Dono 1 alag sides par hain, aur mirror theek yahi maangta hai.

### Brute force

Har phool ko top se uske mod ka naam do. Har naam me left aur right badlo aur dekho ki naam aur ginti ka set wahi raha. Lambe naamon ke liye O(n · h) lagta hai.

### Optimal

Top phool ke left aur right phool ki jodi se shuru karo. Jodi me dono khali ho to theek hai, sirf ek khali ho to nahi. Dono maujood hon to ginti barabar honi chahiye. Phir do nayi jodiyan banao: bahari, pehle ka left aur doosre ka right, aur andar wali, pehle ka right aur doosre ka left. Har phool ek hi jodi me aata hai, to time O(n) hai.

## Code likho

Input padho, `isMirrorDoor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:carved-door-vine-mirror-check-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: left ko left se milana. Ye poochhta hai ki hisse copy hain ya nahi, jo alag sawaal hai.

**Mirror check do pointers ki walk hai jo ulti dishaon me chalti hai.**

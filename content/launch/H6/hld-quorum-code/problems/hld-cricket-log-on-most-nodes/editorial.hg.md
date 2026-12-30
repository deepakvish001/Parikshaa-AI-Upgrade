## Samasya

**Saare servers ke logs ko leader ke log jaisa banao, aur jaano ki kaunsi balls ab kho nahi sakti.**

```text
Input       Output
15          ball at 3
3 2         to 1: prev 2 term 1, entries 1, commit 0
3 1:4 1:1   1: no 0 term 3, length 2, commit 0
2 1:4 2:W   from 1: leader commit 0
1 1:4 1:1   to 1: prev 1 term 1, entries 2, commit 0
ball 6      1: yes 3 term 3, length 3, commit 0
send 1      from 1: leader commit 3
give 0      to 1: prev 3 term 3, entries 0, commit 3
give 0      1: yes 3 term 3, length 3, commit 3
send 1      from 1: leader commit 3
give 0      to 2: prev 2 term 1, entries 1, commit 3
give 0      log 0 commit 3 1:4 1:1 3:6
send 1      log 1 commit 3 1:4 1:1 3:6
give 0      log 2 commit 0 1:4 1:1
give 0
send 2
```

Server 1 mana karta hai kyunki jagah 2 alag hai. Ek kadam peeche jagah 1 milti hai, uski purani ball jaati hai aur leader ki balls aati hain. Tab 3 me se 2 servers ke paas term 3 ki ball hai, aur wo commit hoti hai.

## Samasya samjho

- Term aur jagah mil kar entry ka naam hain. 2 logs me ye mil jaayein to pehle ki saari entries bhi milti hain.
- `next` andaaza hai ki kahan se aage badhein. `match` pakka pata hai aur kabhi neeche nahi jaata.
- Commit hui ball scoreboard par dikhayi ja sakti hai: wo aadhe se zyada servers ke paas hai.

> **Note:** Follower ko commit ka pata agle message se hi chalta hai.

## Hal tak pahuncho

### Example 1: chhota message jo der se aata hai

Leader entry 1 bhejta hai, aur wo message dheema hai. Wo phir bhejta hai, ab entries 1 aur 2, aur follower dono le leta hai. Phir dheema message aata hai: jagah 0 ke baad entry 1. Jagah 1 par yahi term pehle se hai, isliye kuch nahi kat ta, aur jagah 2 rehti hai.

**Kyun ye example?** Leader is follower ko jagah 2 ke liye gin chuka hai. Agar ye log kaat de, to commit hui ball bahut kam servers par reh sakti hai.

### Brute force

Saare replies rakho aur har baar dono numbers phir se nikalo. Sahi hai, par har reply par pehle ke saare replies par chalna padta hai.

### Optimal

Follower 1 entry check karta hai, phir nayi entries par chalta hai aur sirf alag term par kaat ta hai. Leader na par peeche jaata hai aur haan par aage koodta hai, aur commit ko apne log ke ant se dhoondhta hai, sirf apne term ki entries me.

## Code likho

Ek `Leader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(most) per message, O(n · new entries) per reply hai aur extra space O(length of the log) per server hai.

Aam galti: Purani entry ko isliye commit kar dena ki majority ke paas hai. Jis server ki aakhri entry ka term naya ho wo ab bhi leader ban kar use badal sakta hai. Leader ke apne term ki entry majority par ho to ye ruk jaata hai.

**Copies sirf apne term ke liye gino; jo entry commit karte ho wo pehle ki sab ko saath le jaati hai.**

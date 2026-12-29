## Samasya

**Match ko fixed steps se guzaro, teen jagah kism ko mana karne do, aur har result ek baar announce karo.**

```text
Input                        Output
7                            3-1
play kites lions 2 1 0 2 1   2-2
play lions foxes 1 2 2       0-4
kind knockout                replay
play foxes kites 1 0 4       4
play foxes bears 2 1 0 0 1   1
points kites
points lions
```

League ki jeet 3 points deti hai aur draw har ek ko 1. Knockout ki jeet 1 deti hai. Aakhri match dono parts milakar barabar hai, isliye `replay` hai aur table waisi hi rehti hai.

## Samasya samjho

- Hooks haan ya nahi return karte hain. Wo kuch badalte nahi.
- Table ko sirf base class chhooti hai, isliye koi kism aise match ke points nahi de sakti jo gina hi nahi gaya.
- `mayGoOn` part se pehle ka score dekhta hai, kyunki referee ko us waqt wahi pata hai.

> **Note:** Kism ek niyam jod sakti hai, par niyamon ka kram nahi badal sakti.

## Hal tak pahuncho

### Example 1: hostel ki volleyball wali shaam

Ye kism tab rukti hai jab ek taraf 5 se aage ho. Parts 3 aur 1, 4 aur 1, 2 aur 2 hain. Part 2 se pehle antar 2 hai, part 3 se pehle 5, isliye jawab nahi hai. Result `abandoned` hai, wo announce hota hai, aur kisi ko points nahi milte.

**Kyun ye example?** Sawaal har part se pehle aata hai, isliye teesra part gina hi nahi jaata.

### Brute force

`play` ko har kism mein copy karo aur andar apne checks daalo. League wali copy announce karna bhool jaati hai, knockout wali draw dekhne se pehle points de deti hai, aur teesri kism ko chunna padta hai ki kis copy se shuru kare.

### Optimal

`play` result ek private method se leta hai jisme jaldi return hain, phir use announce karta hai. Isliye result tak chaar raaste hain aur announcement ki ek jagah. Hooks ka default haan hai, aur kism sirf apna niyam likhti hai. `GateDay` ek sawaal jodta hai aur `KnockoutDay` ka niyam bina jaane rakhta hai.

```text
     MatchDay «abstract» -----------------> Table
     play(home, away, goals)   fixed        add(team, points)
     winPoints()               must be written
     mayStart, mayGoOn, accepts    hooks: yes
     announce(result)              hook: nothing
          ^                 ^
          |                 |
      LeagueDay         KnockoutDay   accepts: no draw
          ^                 ^
      LimitDay          GateDay       (the program's)
      mayGoOn           mayStart
```

## Code likho

Ek `MatchDay` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a match hai aur extra space O(1) hai.

Aam galti: Draw ko sambhalne ke liye `KnockoutDay` mein `play` dobara likhna. Akele chal jaata hai. Us par nayi kism bani to wo aise match par `replay` kehta hai jo shuru hi nahi hona tha.

**Hook sawaal ka jawab deta hai; kab poochhna hai aur jawab ka matlab kya hai, ye base class tay karti hai.**

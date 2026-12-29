## Samasya

**Link ko uska apna data do aur wo data ek hi jagah rakho.**

```text
Input                     Output
7                         ok
team kites 100            budget
sign kites arun 2024 60   ok
sign kites bina 2024 50   arun:60 bina:40
sign kites bina 2024 40   100
squad kites 2024          2024:kites:60
spent kites 2024
career arun
```

`arun` 100 mein se 60 leta hai. `bina` ko 50 nahi mil sakta, par 40 theek fit hota hai. `squad` aur `career` wahi objects do siron se padhte hain.

## Samasya samjho

- Ek player ke ek team ke saath kai contracts ho sakte hain, har season ka ek.
- Season aur fee jodi ki baat hai, kisi ek ki nahi.
- `changeFee` contract par call hota hai, aur kisi taraf ko bataya nahi jaata.

> **Note:** Jis link ka apna data ho use association class kehte hain.

## Hal tak pahuncho

### Example 1: ek tutor, uske students aur har mahine ke ghante

Meena Tarun ko padhati hai, May mein 8 ghante aur June mein 6. Ye do link hain, har mahine ka ek. May 9 ho jaaye to wahi ek link badalta hai. Meena ka May ka jod aur Tarun ka bill dono usi ko padhte hain, aur June waisa hi rehta hai.

**Kyun ye example?** Ghante na Meena par likhe ja sakte hain na Tarun par, kyunki unhi do logon ke liye do alag numbers hain.

### Brute force

Player mein season se fee ka map rakho aur team mein player se fee ka. Har sign, cancel aur badlav ko dono likhne padte hain. Jo pehla method ek bhoolega, uske baad dono taraf alag baat kahenge.

### Optimal

`Team.sign` check karta hai, ek `Contract` banata hai aur wahi object dono jagah rakhta hai. Jod poochhne par nikalta hai, isliye purana ho hi nahi sakta. Contract apni team ko jaanta hai, isliye `changeFee` budget dekh sakta hai: apni purani fee jod se hatata hai, phir nayi jodta hai.

```text
   Player 1 <------ Contract ------> 1 Team
   contractIn       season             sign, cancel
   contracts        fee                contracts(season)
   earned           changeFee          spent(season)
      |                ^                  |
      +---- 0..* ------+------ 0..* ------+
```

## Code likho

Ek `Team` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a call, k contracts of a team or player hai aur extra space O(k) hai.

Aam galti: Fee ki copy rakhna, ya doosri taraf ke liye doosra contract banana. Pehle badlav tak sab theek chalta hai.

**Jab koi baat do objects ki saath mein ho, to link ko apni class do.**

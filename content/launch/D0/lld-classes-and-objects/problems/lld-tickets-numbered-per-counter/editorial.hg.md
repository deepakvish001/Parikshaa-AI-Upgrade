## Samasya

**Har ticket ko apni window ka serial aur poore stand ka number do.**

```text
Input           Output
7               a-1 1
open w1 a       a-2 2
issue w1 asha   ok
issue w1 ravi   2 1
cancel w1 1     asha a-1 1
counts w1       2
show 1
made
```

Tickets `a-1` aur `a-2` ke number 1 aur 2 hain. Cancel ke baad 2 issued aur 1 active hai, aur `show` ko purana label ab bhi milta hai.

## Samasya samjho

- Serial ek window ka hai, isliye wo usi object ka field hai.
- Number saare tickets ka saath mein hai, isliye wo `static` hai, class par.
- `issued` sirf badhta hai. `active` ghat sakta hai, isliye usse agla serial nahi nikal sakta.

> **Note:** `static` matlab class ke liye ek hi value, objects chaahe kitne hon.

## Hal tak pahuncho

### Example 1: mele ki subah do windows

Window 1 ka code `m` hai, window 2 ka `n`. Bikri 1, 2, 2, 1 kram mein hoti hai. Labels `m-1`, `n-1`, `n-2`, `m-2` hain, aur number 1, 2, 3, 4.

**Kyun ye example?** Number seedhe chalte jaate hain, aur har serial apni window par shuru hota hai.

### Brute force

Program ek badi list rakhe aur har label ke liye usme gine. Use pata hona chahiye ki kis window ne kya becha, aur do windows ka code ek ho to gadbad ho jaati hai, kyunki label ab nahi batata ki ticket kiska hai.

### Optimal

`Ticket` apne constructor mein class ki ginti badhata hai, isliye koi ticket bina gine nahi ban sakta. `BookingCounter` apna serial aur apne active tickets ka set rakhta hai. `cancel` object ko is set se nikaalta hai: doosri window ka ticket aur cancel hua ticket, dono bas wahan hain hi nahi, aur ek jaanch dono niyam sambhalti hai.

```text
  BookingCounter -- issues --> Ticket
  - code                0..*   - made  «static»  one for all tickets
  - issued                     - passenger
  - active: set of Ticket      - label     code-serial
  + issue(passenger)           - number    place among all
  + cancel(ticket)             + passenger(), label(), number()
  + issued(), active()         + madeSoFar()  «static»
```

## Code likho

Ek `BookingCounter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(t) for t tickets hai.

Aam galti: Dono gintiyon ko `static` bana dena. Ek window par har test sahi hai, aur doosri window 1 ki jagah 3 se shuru hoti hai.

**`static` likhne se pehle poocho ki kya doosre object ko ye sach mein baantna chahiye.**

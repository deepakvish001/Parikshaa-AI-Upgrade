## Samasya

**Kisi bhi game ke kuch saves rakhna, bina shelf ko bataye ki game kis cheez se bana hai.**

```text
Input       Output
9 2         saved
pick lamp   saved
save cave   saved
earn 5      fort lake
save fort   yes
save lake   5 lamp
slots       no
load fort
hero
load cave
```

Teesre save ko jagah chahiye, isliye sabse purana slot `cave` jaata hai. `fort` 5 coins aur ek lamp ke saath save hua tha.

## Samasya samjho

- Do alag kaam hain: `Hero` jaanta hai save mein kya hai, `SaveShelf` jaanti hai kaun se saves rahenge.
- `Memo` mein jaan boojhkar koi method nahi hai. Shelf chaahe to bhi use padh nahi sakti.
- `locked` aur `full` game se kuch maangne se pehle tay hote hain.

> **Note:** Memento pattern mein shelf ko caretaker kehte hain, aur game ko originator.

## Hal tak pahuncho

### Example 1: do slots wali shelf

`x` save karo, `y` save karo, phir `x` dobara: ab kram `y x` hai. `y` ko lock karo aur `z` save karo: `y` ja nahi sakta, isliye `x` khaali hota hai aur kram `y z` hai.

**Kyun ye example?** Ek chhota run dono niyam dikhata hai, replaced slot ki nayi umar aur lock.

### Brute force

Shelf hero ke coins aur bag khud rakhe. Race ke liye doosri shelf chahiye, agle game ke liye teesri, aur har ek mein limit aur locks phir se likhne padte hain.

### Optimal

Har game apni memo class banata hai jisme copies hain. Shelf memos ko save hone ke kram mein rakhti hai. Replaced slot apni jagah chhodkar end mein judta hai; limit par pehla unlocked slot jaata hai. Uske baad hi `game.save()` call hota hai.

```text
  «interface»                                 «interface»
     Game  <------- asks save, load -------   SaveShelf(limit)
  save, load                                  save, load, lock
   ^      ^                                   unlock, slots
   |      |                                      |
  Hero   Race (the program's)                    | 0..limit
   |                                             v
   |  makes and reads                        «interface»
   +-----------> HeroMemo ---------------->     Memo
                 coins, copied bag            (no methods)
```

## Code likho

Ek `SaveShelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(limit) for a command, and O(b) to copy a bag of b items hai aur extra space O(limit) saves hai.

Aam galti: Slot mein khud game ko ya uske live bag ko rakhna. Phir har slot game ko abhi jaisa dikhata hai, aur load karne se kuch wapas nahi aata.

**Kya save hoga ye game tay karta hai, kitni der rahega ye shelf.**

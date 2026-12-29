## Samasya

**Aisa mine game banao jo kisi bhi neighbour niyam ke saath chale aur watchers ko bataye ki kya hua.**

```text
Input                   Output
7                       safe
new 3 4 all 2 0 0 2 3   #100
reveal 0 3              #111
show                    ####
flag 0 0                set
around 1 1              safe
state                   won
left                    1
```

0.3 kholne se 5 aur cells khulte hain. 0.0 ka flag cell 1.1 ke 1 se milta hai, isliye `revealAround` aakhri 4 safe cells kholta hai. Saare 10 khule: jeet, do mines par ek flag ke saath.

## Samasya samjho

- Number, failna aur `revealAround` teeno wahi neighbours istemal karte hain.
- `state` khule cells se nikalta hai; flags sirf player ke note hain.
- `opened` ko poori call ki ginti milti hai, har cell ke liye alag call nahi.

> **Note:** `near` board ke bahar ke cells bhi de sakta hai. Unhe ek hi jagah hatao.

## Hal tak pahuncho

### Example 1: 5 cells ki row, beech mein flag

Koi mine nahi aur niyam `Sides` hai. Cell 0.2 par flag hai. 0.0 kholne par 0.1 bhi khulta hai, aur flag failne ko wahin rok deta hai. Flag hatne ke baad 0.1 par `revealAround` ko number 0, koi flag nahi aur ek band cell milta hai, isliye aakhri 3 cells khulte hain aur jeet hoti hai.

**Kyun ye example?** Isse dikhta hai ki failna aur `revealAround` ek hi kaam hain, bas shuru ke cells alag hain.

### Brute force

Har method mein 8 dishaayein likho aur loop ke andar se print karo. Program ka `Jumps` istemal nahi ho sakta, aur uska watcher aadha badla hua board dekhta hai.

### Optimal

`MineBoard` ke paas ek `Neighbours` hai aur wo kabhi nahi poochta ki kaunsa. Kholne ke dono tareeke apne cells `openFrom` ko dete hain, jo unhe waiting cells ki list se kholta hai. Kaam poora hone par `tell` watchers ko batata hai, pehle `opened`, phir `ended`.

```text
  «interface»                                   «interface»
  Neighbours <--- 1 --- MineBoard --- 0..* ---> Watcher
  near(row, col)        reveal, flag            opened(cells)
   ^     ^     ^        revealAround, state     ended(state)
   |     |     |        minesLeft, show             ^
   |     |     |        addWatcher                  |
   |   Sides   |                                  Diary
AllAround    Jumps                           (the program's)
        (the program's)
```

## Code likho

Ek `MineBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows · cols) for a call that opens cells hai aur extra space O(rows · cols) hai.

Aam galti: Kaam ke beech mein watcher ko batana. Wo state poochta hai aur `playing` sunta hai, jabki yahi call game jeet ya haar jaati hai.

**Pehle badlav poora karo, phir doosron ko batao.**

## Samasya

**Aisi ids banao jo time aur shard khud batayein, aur unke kram se theek utni hi rows padho jitni page me hain.**

```text
Input               Output
10                  164
3 2 2               165
slip 10 4           168
slip 10 7           148
slip 10 5           166
slip 9 1            10 2 0
slip 10 1           148 164 rows 2
read 168            165 166 rows 2
page 1 9 10 2 -     none rows 0
page 1 9 10 2 164
page 0 0 99 5 -
```

Time 10 ki teen slips shard 1 me hain, ids 164 se 166. Time 9 ki der se aayi slip ko 148 milta hai, isliye wo hamare sort kiye bina unse pehle aati hai.

## Samasya samjho

- Time sabse upar hai, isliye nayi ids har shard ke ant me aati hain.
- `farmer % shards` subah ki bheed ko baant deta hai: ek hi second me saare shards slips lete hain.
- `read` id ka shard bata deta hai, isliye khoj ek hi shard se poochti hai aur jagah ki koi table nahi chahiye.

> **Note:** Sequence number time aur shard ke ek jode ki ginti hai. Ek hi second me har shard ke apne numbers hain.

## Hal tak pahuncho

### Example 1: do seemaayein aur ek cursor

1 shard bit aur 1 sequence bit lo, to ek second ki keemat 4 hai. Shard 1 me time 3 se 4 tak ki seemaayein 3 * 4 + 2 = 14 aur 4 * 4 + 2 + 1 = 19 hain. Pichhla page 15 par khatam hua ho to agla scan 16 se 19 tak chalta hai.

**Kyun ye example?** Upar ki seema me sabse bada sequence number chahiye, warna aakhri second ki slips chhoot jaati hain. Neeche ki seema 14 aur 16 me se badi wali hai.

### Brute force

Har page ke liye har slip dekho aur sort karo. 2000 slips par 5 rows ka page 2000 baar dekhna maangta hai, aur har page par phir wahi.

### Optimal

Teenon hisson ko shift se pack karo. Time aur shard ke har jode ki ginti rakho, kyunki der se aayi slip purana second phir khol sakti hai. Page do seema wali ids ke beech ek scan hai, aur `after` neeche wali ko upar karta hai.

## Code likho

Ek `SlipIds` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) to make or read an id, one range scan for a page hai aur extra space O(number of different pairs of time and shard) hai.

Aam galti: Sirf sabse naya second yaad rakhna, jaisa apni ghadi wala id banane wala kar sakta hai. Yahan time slip se aata hai. Pehli hi der se aayi slip ko aisi id milti hai jo pehle se hai, aur do me se ek kisaan ko paisa nahi milta.

**Har khoj ko jo chahiye wo id me rakho, aur padhne ka kaam uske kram ko karne do.**

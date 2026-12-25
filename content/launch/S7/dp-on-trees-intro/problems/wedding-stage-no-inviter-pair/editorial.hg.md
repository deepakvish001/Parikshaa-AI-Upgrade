## Samasya

**Sabse bade total joy wale guests chuno, guest aur uska inviter kabhi saath nahi.**

```text
Input         Output
6             21
5 8 4 6 3 7
1 1 2 2 3
```

Daadi aur sabse neeche ke teen guests ne ek doosre ko nahi bulaya, to chaaron baith sakte hain. Milkar wo 21 dete hain.

## Samasya samjho

- `inviter[i]` guest `i` ko ek pehle wale guest se jodta hai, to guests ek tree banate hain.
- Sirf seedhe link maayne rakhte hain: daada aur pota dono baith sakte hain.
- Negative guests bas door reh sakte hain.

> **Note:** Khaali stage bhi sahi choice hai, to jawab kam se kam 0 hai.

## Hal tak pahuncho

### Example 1: teen ki ek chhoti chain

Chain me joys 4, 10, 5 lo. Guest 3 ka sit 5 aur stand 0 hai. Guest 2 ka sit 10 + 0 = 10 aur stand max(5, 0) = 5 hai. Guest 1 ka sit 4 + 5 = 9 aur stand max(10, 5) = 10 hai. Jawab 10 hai.

**Kyun ye example?** Dono siron ko lene se 9 milta hai, par akela beech wala guest 10 deta hai. Levels ke kisi tay pattern par bharosa nahi kar sakte.

### Brute force

Guests ka har set aazmao aur niyam check karo. 100000 guests ke sets ki ginti kisi bhi computer ke bas se bahar hai.

### Optimal

Guest v baithta hai ya nahi, ye tay ho jaye to har invitee ke neeche ke group alag alag hain. sit[v] aur stand[v] rakho. Baitha guest har invitee ki stand value jodta hai. Na baitha guest har invitee ki dono values me se badi jodta hai. Inviters ke number chhote hain, to guest n se guest 2 tak values bharo. Jawab max(sit[1], stand[1]) hai.

## Code likho

Input padho, `bestStage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-stage-no-inviter-pair-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: saare even levels ya saare odd levels chun lena. Best set aksar inhe milata hai.

**Jab choice sirf padosiyon par asar kare, to har node par har choice ka ek state rakho.**

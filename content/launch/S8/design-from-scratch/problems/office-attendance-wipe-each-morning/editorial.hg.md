## Samasya

**Har din ka pehla punch rakho aur har subah sab ek saath saaf karo.**

```text
Input         Output
8             540
punch 7 540   555
punch 3 555   540
punch 7 600   2
present       -1
newday        610
when 7        1
punch 7 610
present
```

Ids 7 aur 3 punch karte hain, aur 7 ka doosra punch 540 hi rakhta hai. Do log present hain. Naye din ke baad koi nahi, jab tak 7, 610 par punch nahi karta.

## Samasya samjho

- Din ka sirf pehla punch rakha jaata hai.
- `newDay` saari entries aur ginti hata deta hai.
- Din bina kisi punch ke bhi ek ke baad ek aa sakte hain.

> **Note:** Poochho ki wipe kitni baar hoti hai. Kabhi kabhi ho to seedha clear theek hai; yahan wahi zyaadatar calls ho sakti hain.

## Hal tak pahuncho

### Example 1: ek worker ke teen din

Din 1 par id 8, 500 par punch karta hai, stamp 1 ke saath. Din 2 shuru: id 8 ka stamp 1 hai aur aaj 2, to wo absent padha jaata hai. Wo 520 par punch karta hai aur stamp 2 milta hai. Din 3 shuru, aur wo phir absent hai, bina koi box chhue.

**Kyun ye example?** Purani value memory me rehti hai, aur sirf stamp batata hai ki wo mar chuki hai.

### Brute force

Aaj ke punches ki list rakho aur dhoondho. Lookup list ki lambai jitna mehnga hai. Har subah das lakh boxes ki fixed table saaf karna aur bura hai: 10^11 tak writes.

### Optimal

`day` rakho, 1 se shuru. Har id ke liye likhne ka din aur minute rakho. Punch tabhi likhta hai jab rakha din `day` se alag ho, aur tab ginti badhti hai. `when` minute tabhi maanta hai jab rakha din aaj ho. `newDay` `day` badhata hai aur ginti 0 karta hai.

## Code likho

Ek `AttendanceSheet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-attendance-wipe-each-mo-run]]

Time complexity O(1) for each operation hai aur extra space O(largest id) hai.

Aam galti: naye din par jaana par ginti ko 0 karna bhool jaana.

**Purana data mitao mat, use expire hone do.**

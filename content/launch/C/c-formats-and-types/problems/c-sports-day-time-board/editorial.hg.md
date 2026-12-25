## Samasya

**Kata hua naam aur round kiya hua time fixed columns mein kaise print karein?**

```text
Input       Output
2 4         [Ravi    ][  12.50]
Ravi 12.5   [Sana    ][   9.25]
Sana 9.25
```

`cut` 4 hai aur dono naam 4 letters ke hain, isliye dono poore rehte hain aur 4 spaces paate hain. `12.5` ban jaata hai `12.50`, yaani 5 characters, to usse pehle 2 spaces aate hain.

## Samasya samjho

- `cut` ek baar padha jaata hai aur har runner par lagta hai.
- Width 8 aur precision `cut` do alag numbers hain: ek pad karta hai, doosra kaatta hai.

> **Note:** `cut` se chhota naam bina kisi extra kaam ke poora print hota hai.

## Hal tak pahuncho

### Example 1: naam katta hai aur time round hota hai

`Simran`, `cut` 2 aur time 7.999 lo. Precision sirf `Si` rakhta hai, aur width 8 uske baad chhe spaces jodta hai. Time 2 digits tak round hota hai: 7.999, 7.99 se zyada 8.00 ke paas hai, to `8.00` dikhta hai. Usse pehle teen spaces milkar 7 characters banate hain. Line hai `[Si      ][   8.00]`.

**Kyun ye example?** kaatna, pad karna aur round karna teeno hote hain, aur rounding point se pehle wala digit bhi badal deti hai.

### Brute force

Tum pehle kuch letters doosre array mein copy karke, end mark laga kar, loops se spaces print kar sakte ho. Haath se rounding karne mein galti aasaani se hoti hai.

### Optimal

Format mein pehle width aati hai aur point ke baad precision. `%f` mein precision point ke baad ke digits hai, aur round `printf` khud karta hai. `%s` mein precision string se liye jaane wale characters ki upari had hai. Yahan ye har run mein badalti hai, isliye `.*` likho aur `cut` ko `name` se theek pehle pass karo. `-` flag naam ko left mein rakhta hai.

## Code likho

Input padho, `print_runner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `%-8s` likhna. Width kuch nahi kaatti, isliye lamba naam poori line bigaad deta hai.

**Width column ko chauda karti hai; precision uske andar aane wali cheez ko seemit karta hai.**

## Samasya

**Store ke bytes gino, aur isi ginti ko ulta karke sabse lambi chat nikaalo jo card par aa jaaye.**

```text
Input              Output
2                  1280 7
2 2 1 4 8 2 0 16   144 7
1 10 1000
3 1 4 2 2 2 0 8
1 10 120
```

Do groups ki 8 numbers wali keys aur values milkar 32 numbers hain, 64 bytes. Do layers mein ek token 128 bytes leta hai, isliye das tokens 1280 lete hain aur 1000 bytes mein 7 aate hain.

## Samasya samjho

- Ek layer mein ek token ko ek jagah kaho. Har jagah ke bits barabar hain.
- `heads` is hisaab mein sirf bhatkaata hai: query ek baar kaam aati hai aur phenk di jaati hai.
- Round sirf ek baar hota hai, bilkul ant mein.

> **Note:** Keys baantne se ek jagah ka kharch badalta hai. Window se jagah ki ginti badalti hai. Isliye models aksar dono saath rakhte hain.

## Hal tak pahuncho

### Example 1: ek chhota card

4 layers, unmein 1 full, window 10, ek jagah 6 bytes, limit 300. Limit mein 50 jagah aati hain. Das tokens 4 · 10 = 40 jagah bharte hain. Bachi 10 jagah ek full layer ko milti hain, har token par ek: 10 + 10 = 20 tokens.

**Kyun ye example?** Chat window ke paar jaati hai, isliye ginti ki dono raftaar kaam aati hain.

### Brute force

Ek ek token badhao jab tak limit paar na ho. 10^15 bytes aur ek byte ka token ho to ye 10^15 steps hain.

### Optimal

Window tak har token par jagah `layers` se badhti hai, aur uske baad `full` se. Nikaalo ki limit mein kitni jagah aati hain. Agar unse saari window nahi bharti, to `layers` se divide karo. Agar bhar jaati hain, to window wali layers ki jagah ghatao aur baaki ko `full` se divide karo. `full` 0 ho to store badhna band kar chuka hai, isliye jawab -1 hai.

## Code likho

Input padho, `store_size` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Window bharne ke baad bhi limit ko saari layers wale token ke kharch se divide karna. Baad ke tokens usse saste hain.

**Ek jagah ka kharch nikaalo, phir jagah gino.**

## Samasya

**Poora order pack karo ya har tray ko bilkul pehle jaisa chhodo, ye kaise?**

```text
Input       Output
2 2         PACKED 3
5 3         SHORT tray 2 by 3, back 2
2 1 2 2 1   3 2
2 1 2 2 5
```

Pehla order success hota hai aur 3 aur 2 pieces bachte hain. Doosra tray 1 se 2 leta hai aur phir tray 2 se 5 chahiye, to 3 kam hain aur 2 pieces wapas jaate hain.

## Samasya samjho

- Checks line by line hote hain, pehle wali lines ke baad bachi ginti par.
- `back` sirf wo pieces ginta hai jo is order ne le liye the.

> **Note:** jo line fail hui wo khud kuch nahi leti.

## Hal tak pahuncho

### Example 1: teesri line kharab

Trays mein 5 aur 5 hain. Order tray 1 se 4, tray 2 se 4, phir `-1` pieces maangta hai. Do lines ke baad trays mein 1 aur 1 hain aur `done` 2 hai. Teesri line `BadQtyException` throw karti hai. `finally` dekhta hai ki `ok` false hai, har tray mein 4 jodta hai aur 8 pieces wapas likhta hai.

**Kyun ye example?** exception loop se bahar gayi, phir bhi kisi ke catch karne se pehle trays theek ho gayi.

### Brute force

Har order se pehle poore `stock` array ki copy lo aur fail hone par wapas rakho. Ye sahi hai, par ek line ke order par bhi `n` steps lagte hain aur pata nahi chalta ki asal mein kaunsi lines hui.

### Optimal

Chhoti hierarchy se caller saari order errors ko `OrderException` maan sakta hai, aur `catch (NoTrayException | BadQtyException e)` do types ko ek hi code se handle karta hai. `book` mein poori hui lines gino. Loop ke baad hi `ok = true` karo. `finally` return par bhi chalta hai aur throw par bhi, isliye wo `ok` dekh kar sirf poori hui lines ulta karta hai.

## Code likho

Input padho, `book` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total lines + q) hai aur extra space O(1) hai.

Aam galti: pehle saari lines check karna aur phir pieces lena. Ek hi tray ki do lines alag alag pass ho jaati hain aur milkar tray ko zero se neeche le jaati hain.

**finally hamesha chalta hai; flag batata hai ki undo karne ko kuch hai ya nahi.**

## Samasya

**Invoice ke jod se wo ek digit dhoondho jo galat padha gaya.**

```text
Input
2
{"lines": [{"qty": 40, "price": 250, "amount": 70000}, {"qty": 12, "price": 175, "amount": 2100}], "subtotal": 12100, "freight": 900, "discount": 0, "total": 13000}
{"lines": [{"qty": 2, "price": 500, "amount": 1000}], "subtotal": 1000, "freight": 140, "discount": 40, "total": 1100}

Output
{"fixes": [{"field": "amount", "line": 1, "value": 10000}], "ok": false}
{"fixes": [], "ok": true}
```

Pehle invoice ki line 1 apne aap mein galat hai, aur uska amount theek karne se subtotal bhi theek ho jaata hai, yaani sab phir se mil jaata hai.

## Samasya samjho

- Galat amount do rules todta hai, galat quantity sirf ek. Poori jaanch ko ye jaanne ki zaroorat nahi.
- Freight, discount aur total ke liye kai fixes aam baat hai, kyunki unhe ek hi rule baandhta hai.
- `ok` false ke saath khaali `fixes` bhi jawab hai: page insaan ko bhejo.

> **Note:** Fix sirf ek suggestion hai. Broker ke tool mein clerk scan par wo jagah dekhta hai aur yes ya no dabaata hai.

## Hal tak pahuncho

### Example 1: ek line ka chhota invoice

7 guna 30 aur amount 270. Quantity 9 honi chahiye, jo ek digit door hai, aur subtotal 270 bhi milta hai. Price 38 aata hai aur kuch bachta hai, isliye wo fail. Amount 210 ek digit door hai, par tab subtotal 270 galat hai. Ek fix bachta hai: quantity 9.

**Kyun ye example?** Isme teeno jaanch dikhti hain: rule ki chahi hui value, ek digit, aur poora invoice.

### Brute force

Har number ka har digit har doosre digit se badlo aur jaancho. Invoice mein sau se zyada numbers ho sakte hain, yaani ek page ke liye hazaaron poori jaanch.

### Optimal

Baaki sab sahi hon to number ki ek hi value uske rule ko poora karti hai. Isliye har number ke liye ek hi koshish. Theek ek digit door na ho to chhodo, warna value daalo, poori jaanch chalao, aur purani value wapas rakho.

## Code likho

Input padho, `find_slip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l^2) per case, l lines hai aur extra space O(l) hai.

Aam galti: Wahi jagah theek karna jahan jod nahi milta. Jo subtotal fit nahi hota wo aksar sahi hota hai, aur upar ka ek amount galat.

**Jin numbers ko aapas mein milna chahiye wahi tumhare sabse saste proofreader hain.**

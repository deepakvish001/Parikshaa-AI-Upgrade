## Samasya

**Aise zones, server ka kind, servers, store machines aur copies dhoondo jo ek zone jaane par bhi peak utha lein.**

```text
Input
2
{"online": 240000, "messages": 6000, "kinds": [[10000, 100, 10], [20000, 400, 18], [40000, 100, 30]], "back_s": 60, "history": 10, "store_ops": 10000, "safe": 1, "zone_price": 100, "store_price": 30, "copy_price": 20, "budget": 965}
{"online": 240000, "messages": 6000, "kinds": [[10000, 100, 10], [20000, 400, 18], [40000, 100, 30]], "back_s": 60, "history": 10, "store_ops": 10000, "safe": 1, "zone_price": 100, "store_price": 30, "copy_price": 20, "budget": 950}

Output
{"zones": 2, "kind": 0, "servers": 24, "stores": 4, "copies": 2}
room:ok back:ok store:ok safe:ok cost:ok
null
no design
```

wapas aane ko ek minute ho to 2 zones me saste dheeme servers kaafi hain, aur unka toofan chhota rehta hai.

## Samasya samjho

- Saare sizes bache hue zones ke liye hain, par daam saare zones ka hai.
- Zyada zones yaani kam log tootte hain aur kam khaali jagah rakhni padti hai, par har zone ka tay daam judta hai.
- Toofan ki raftaar servers tay karte hain, aur use jhelna stores ko padta hai.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design se ek zone hata kar ginta hai.

## Hal tak pahuncho

### Example 1: darwaze ke peeche ka toofan

Maan lo 10 servers bache hain aur har ek 300 log har second andar leta hai. Har insaan 10 purane messages padhta hai, yaani stores par har second 30000 requests. 100 log har second wale dheeme servers sirf 10000 banate hain. Wapas aane ka time ijaazat de to dheema darwaza store machines bachata hai.

**Kyun ye example?** Darwaza sirf servers ka maamla lagta hai, par uska daam stores me dikhta hai.

### Brute force

Ranges me 4 × 3 × 100 × 100 × 5 design hain, yaani ek case ke 600,000.

### Optimal

Copies par paisa lagta hai aur `safe + 1` se zyada kabhi madad nahi karti, isliye utni hi lo. Phir zones aur kind ke saare jode dekho. Ek jode ke liye jagah aur wapas aane ka time, dono servers ki ek sabse kam ginti dete hain; badi wali lo. Ek aur server sirf daam aur toofan badhata, isliye sabse kam hi sahi hai. Ab toofan pata hai, aur ek bhaag se store machines mil jaati hain. 12 jodon ka poora daam milao.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(zones · kinds) hai aur extra space O(1) hai.

Aam galti: Pehle servers ko unke apne daam se tay karna aur stores baad me dekhna. Jo faisla servers par 50 bachata hai wo stores par 200 laga sakta hai.

**Design us minute ke liye karo jo zone jaane ke turant baad aata hai, jab saare toote hue log ek saath darwaza khatkhatate hain.**

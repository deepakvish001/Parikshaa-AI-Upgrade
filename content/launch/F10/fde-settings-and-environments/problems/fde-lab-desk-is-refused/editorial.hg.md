## Samasya

**Wo address dhoondho jahan se call sach mein aayi, aur dekho allow list mein wo hai ya nahi.**

```text
Input
2
{"peer": "10.9.0.1", "header": "10.4.2.7", "proxies": ["10.9.0.1"], "allow": ["10.4.2.0/24"]}
{"peer": "203.0.113.50", "header": null, "proxies": ["10.9.0.1"], "allow": ["10.4.2.0/24"]}

Output
{"client": "10.4.2.7", "ok": true}
{"client": "203.0.113.50", "ok": false}
```

Proxy ne `10.4.2.7` likha, jiske pehle 24 bits entry se milte hain. Bahar wala caller seedhe aaya, aur uske liye koi entry fit nahi hoti.

## Samasya samjho

- `peer` caller apni marzi se nahi likh sakta; header likh sakta hai.
- Har bharose wala proxy ek hi address ki gawaahi deta hai, apne baayen wale ki.
- `/n` bits ginta hai, numbers nahi: `/20` teesre number ke beech mein khatam hota hai.

> **Note:** Python ki library ka `ipaddress` networks jaanta hai; header par chalna phir bhi tumhara kaam hai.

## Hal tak pahuncho

### Example 1: ek proxy aur `/30` wali pharmacy

Proxy `10.9.0.2` hai, header `10.4.2.7, 10.4.2.14`, entry `10.4.2.12/30`. Daayen se `10.4.2.14` proxy nahi hai, isliye wahi client hai. 12 se 15 tak pehle 30 bits same hain: allowed. `10.4.2.7` kabhi padha hi nahi jaata.

**Kyun ye example?** Baayan address utna hi achha dikhta hai aur uski baat ka koi matlab nahi.

### Brute force

`peer` ko header ke peeche rakho, daayen sire se proxies hatate jao jab tak hain, aur addresses ko 32 zero aur one likhkar milao. Samajhna aasaan hai, aur chhote headers mein utna hi fast.

### Optimal

`peer` saaf karo. Wo proxy nahi hai to wahi client hai. Warna header par daayen se chalo, proxies chhodo, aur pehle doosre hisse par ruko; wo address nahi hai to mana karo. Client aur entry ko number banao aur `32 - n` ke shift ke baad milao.

## Code likho

Input padho, `check_caller` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h + a) per call, h the parts of the header and a the entries hai aur extra space O(h) hai.

Aam galti: Sabse baayan address lena. Building ke andar ka har test paas hota hai, aur bahar ka har aadmi apna address khud chun sakta hai.

**Header ki line par utna hi bharosa karo jitna tum jaante ho ki use kisne likha.**

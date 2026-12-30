## Samasya

**Chalte servers, log bhejne ka tareeka aur snapshots aise chuno ki list ka har disaster apne loss aur apne samay me rahe, aur daam bank de sake.**

```text
Input
2
{"servers": 4, "start_min": 5, "load_min": 40, "replay": 10, "send_min": 1, "own_ms": 6, "trip_ms": 20, "limit_ms": 15, "server_price": 200, "ship_price": 1, "snap_price": 80, "sync_price": 900, "budget": 1050, "disasters": [{"kind": "region", "minutes": 5, "loss_min": 16, "back_min": 12}, {"kind": "garbled", "minutes": 30, "loss_min": 400, "back_min": 90}]}
{"servers": 4, "start_min": 5, "load_min": 40, "replay": 10, "send_min": 1, "own_ms": 6, "trip_ms": 20, "limit_ms": 15, "server_price": 200, "ship_price": 1, "snap_price": 80, "sync_price": 900, "budget": 900, "disasters": [{"kind": "region", "minutes": 5, "loss_min": 16, "back_min": 12}, {"kind": "garbled", "minutes": 30, "loss_min": 400, "back_min": 90}]}

Output
{"standby": 3, "sync": 0, "ship_min": 15, "snap_h": 6}
loss:ok back:ok entry:ok cost:ok
null
no design
```

Teen chalu servers, har 15 minute me shipment aur har 6 ghante me snapshot. Region jaane par 16 minute ki entries khoti hain, aur bank 11.5 minute me wapas aata hai.

## Samasya samjho

- Loss ka matlab hai ki sabse nayi achhi copy kitni purani hai. Wapas aane ka samay is par hai ki kitna taiyaar hai.
- Doosre region ka intezaar karne se kuch nahi khota, par har entry dheemi hoti hai aur kata link bank ko rok deta hai.
- Koi server na chal raha ho to replay ka samay bhi snapshots tay karte hain.

> **Note:** Ek kind ke kai disasters list me ho sakte hain, har ek apni limits ke saath. Sab tikne chahiye.

## Hal tak pahuncho

### Example 1: ek server ya zyada shipments

Maan lo region jaane ka pata chalne ke baad 9 minute bache hain, ek server kam hai jo 5 me start hota hai, aur log 4 guna speed se replay hota hai. Bache 4 minute me 16 minute ka log replay hota hai. Isliye `ship_min` zyada se zyada 16 hai, chahe bank 30 minute khona seh sakta ho.

**Kyun ye example?** Servers ki ginti aur shipping ek doosre ko kheenchte hain. Ek server aur hota to shipments kam baar chal jaate.

### Brute force

13 guna 2 guna 60 guna 48 designs, kul 74880, har ek poori list se guzarta hai.

### Optimal

Sync aur standby ke 26 jodon me har ek ke liye sabse kam baar shipping aur sabse kam baar snapshots se shuru karo. Har region disaster ka loss shipping ka gap ghatata hai. Uska samay, servers chal rahe hon to shipping ka gap ghatata hai, aur koi na chal raha ho to snapshots ka. Har garbled disaster snapshots ka gap ghatata hai. Jo bacha wahi is jode ka sabse sasta design hai. Use jaancho, aur sabse sasta joda rakho.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(standby · disasters) per case hai aur extra space O(1) hai.

Aam galti: Sirf region jaane ki taiyaari karna. Ek pal baad standby me bhi wahi bigdi hui passbook hoti hai, aur taaza snapshot na ho to bank kai din kho deta hai.

**Disasters ko ek ek karke dekho aur poocho ki kya abhi bhi achha hai, wo kitna purana hai aur kya pehle se chal raha hai.**

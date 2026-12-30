## Samasya

**Machines, disks, batch size aur zip level aise chuno ki scans samay par, surakshit, jagah ke saath aur budget me store hon.**

```text
Input
2
{"scans": 1000, "scan_us": 500, "batch_us": 5000, "zips": [[100, 0], [60, 200], [40, 900]], "limit_ms": 50, "lose": 60, "total_gb": 10000, "disk_gb": 1000, "machine_price": 100, "disk_price": 30, "budget": 400}
{"scans": 1000, "scan_us": 500, "batch_us": 5000, "zips": [[100, 0], [60, 200], [40, 900]], "limit_ms": 50, "lose": 60, "total_gb": 10000, "disk_gb": 1000, "machine_price": 100, "disk_price": 30, "budget": 370}

Output
{"machines": 2, "disks": 3, "batch": 6, "zip": 1}
fresh:ok power_cut:ok room:ok cost:ok
null
no design
```

Zip ka ek level 4 disks bachata hai aur 2 machines ke paas phir bhi samay bachta hai; agle level par nahi bachta.

## Samasya samjho

- Bada batch disk ka kaam bachata hai, par pehla scan ruka rehta hai aur bijli jaane par zyada khota hai.
- Tez zip disks bachata hai, par kaam badhata hai.
- Kam machines paisa bachati hain, par har ek zyada busy hoti hai, aur usme disks ki sirf 12 jagah hain.

> **Note:** Paisa sirf machines aur disks ka lagta hai. Batch aur zip samay lete hain, paisa nahi.

## Hal tak pahuncho

### Example 1: batch jo bahut chhota, sahi aur bahut bada hai

Maan lo ek machine ko har second 100 scans milte hain, aur ek write me 9 ms aur har scan ka 1 ms lagta hai. Batch 1 ho to wo 100% busy hai aur kabhi poora nahi hota. 3 par har batch 12 ms ka kaam hai aur machine 40% busy hai: kaam ke 20 ms aur bharne ke 20 ms. 20 par sirf bharne me 190 ms lagte hain.

**Kyun ye example?** Samay pehle girta hai phir badhta hai, isliye range ka koi bhi sira pakka jawab nahi hai.

### Brute force

Saari ranges milkar ek case ke liye 12 lakh design banati hain.

### Optimal

Dekho ki daam kis cheez ka hai. Ek zip level aur machines ki ek ginti ke liye `room` disks bata deta hai, isliye koi batch aazmane se pehle hi cost pata hai. Zyadatar jodiyan mehengi hain aur wahin gir jaati hain. Baaki ke liye `lose` jitna chhode utne tak ke batch aazmao; jo bhi fresh ho chalega, kyunki wo muft hai. Koi jodi isliye mat chhodo ki kam machines fail hui ya tik gayi: zyada machines `fresh` aur `power_cut` tod sakti hain.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(zips · machines · batches) hai aur extra space O(1) hai.

Aam galti: Ek baar me ek number tay karna: pehle disks, phir zip, phir machines. Har kadam sasta lagta hai aur us design ka raasta band kar deta hai jo tikta.

**Jab har bachat kisi aur zaroorat ko chot de, to pehle daam wale number tay karo aur muft wale dhoondo.**

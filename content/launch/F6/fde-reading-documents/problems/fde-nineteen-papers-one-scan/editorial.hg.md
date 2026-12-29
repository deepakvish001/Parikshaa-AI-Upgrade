## Samasya

**Mile jule scan ke har page ko uske kaagaz ka kind do, head ke title se.**

```text
Input
1
{"titles": {"commercial_invoice": ["invoice", "commercial invoice"], "packing_list": ["packing list"], "certificate": ["certificate of origin"]}, "pages": [["Luma Lighting Co.", "PACKING-LIST:", "40 cartons"], ["", "Commercial Invoice No. 4471", "Total 12400 USD"], ["Certificate of Origin"]]}

Output
["packing_list", "commercial_invoice", "certificate"]
```

Har page ka title head mein hai, bas ek hi line par nahi. Capital letters, hyphen aur khaali lines se fark nahi padta.

## Samasya samjho

- Head khaali lines ke bina gina jaata hai, kyunki scan unse bhare hote hain.
- Phrase wali sabse upar ki line faisla karti hai, chahe neeche koi lamba phrase ho.
- Sabse lamba phrase sirf ek hi line ke andar dekha jaata hai.

> **Note:** Aise rules zyada tar pages bina kharch ke suljha dete hain. Sirf jo page `unknown` reh jaaye use model ya insaan ko do.

## Hal tak pahuncho

### Example 1: do page ka waybill

Page 1 company ke naam se shuru hota hai, phir `SEA WAYBILL`. Pehli line mein koi phrase nahi, doosri mein hai: waybill. Page 2 ke head mein sirf container numbers hain, isliye wo bhi waybill hai.

**Kyun ye example?** Isme dono raaste dikhte hain: page ka kind apne title se, ya pichhle page se.

### Brute force

Line ke har shabd se aage ke shabd har phrase se milao. Jawab sahi hai, par har shabd par poori table dobara dekhi jaati hai.

### Optimal

Jo letter ya digit nahi hai use space bana do, shabdon ko jodo, aur dono siron par space lagao. Ab dono taraf space wala phrase ek seedhi search hai. Line mein mile har phrase ki length aur jagah lo aur sabse lamba chuno. Bina title wale pages ke liye pichhla kind yaad rakho.

## Code likho

Input padho, `kinds_of` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p · f) line searches per case, p pages and f phrases hai aur extra space O(1) hai.

Aam galti: Ye poochna ki text mein `invoice` hai ya nahi. Shipment ka lagbhag har kaagaz us invoice ka naam leta hai jiska wo hai.

**Kaagaz wo hai jo uska title kehta hai, wo nahi jiska wo zikr karta hai.**

## Samasya

**Pehle jaisi hi rows par tick lagao, par parivaar ki sheet ki har row sirf ek baar padho.**

```text
Input
1
{"guests": [["Sunita Rathore", "Kota"], ["Imran Khan", "Surat"]], "events": [["Sunita Rathore", "Kota"], ["Imran Khan", "Surat"]]}

Output
{"open": [], "rows": [0, 1]}
```

Dono lifaafon ko apni row pehli khuli jagah par mil jaati hai, isliye rows 0 aur 1 par tick lagta hai aur kuch khula nahi rehta.

## Samasya samjho

- Naam aur sheher milkar bhi akele nahi hote. Ek naam ke do cousins ko do lifaafe jaate hain.
- `out` row batata hai, mehmaan nahi. Wo row phir khuli hai, aur sabse upar ho to pehli pasand hai.
- Limit unke server ke liye hai. Apni memory jitni chahe lo, par har baar poori par chal kar nahi.

> **Note:** Pehle lifaafe tez the kyunki unki rows upar thi. Aisa program har chhoti jaanch mein theek dikhta hai.

## Hal tak pahuncho

### Example 1: ek list jisme Ajmer ki Meena Gill naam ki teen mehmaan hain

Wo rows 4, 9 aur 20 mein hain. Do lifaafe 4 aur 9 par tick lagate hain. Row 4 wapas nikalti hai. Ab khuli rows 4 aur 20 hain, aur agle lifaafe ko 4 milti hai.

**Kyun ye example?** 4 ko ruki rows ke ant mein rakhte to 20 par tick lagta aur galat mehmaan khula reh jaata.

### Brute force

Har lifaafe ke liye upar se dhoondna. 3,000 mehmaanon par ye network par kareeb 4,500,000 reads hain, zyadatar un rows ke jo pehle padhi ja chuki hain.

### Optimal

Sheet ek baar padho aur chhote aksharon mein naam aur sheher se uski khuli rows ke numbers tak ka dict banao, numbers heap mein. Lifaafa sabse chhota number leta hai, kharaab lifaafa apni row wapas daalta hai. Dono tez hain, sheet kitni bhi badi ho.

## Code likho

Input padho, `tick_off` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + e) log n) per case hai aur extra space O(n) hai.

Aam galti: Dict mein har naam ke liye ek hi row number likhna. Aakhri wala bachta hai, aur ek naam wale baaki mehmaan kho jaate hain.

**List ko ek baar index mein badlo, aur index ko har key ki saari rows yaad rakhne do.**

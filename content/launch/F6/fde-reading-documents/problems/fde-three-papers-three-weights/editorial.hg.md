## Samasya

**Har field ka faisla us sabse zaroori paper se karo jo apni value saabit karta hai, aur batao kaunse papers alag kehte hain.**

```text
Input
1
{"papers": [{"kind": "invoice", "revision": 1, "text": "net 4820 kg value 12400 USD", "readers": [{"net_kg": "4820", "value": "12400"}, {"net_kg": "4820", "value": "14200"}]}, {"kind": "packing_list", "revision": 2, "text": "40 cartons net 4280 kg", "readers": [{"net_kg": "4280"}, {"net_kg": null}]}, {"kind": "bill_of_lading", "revision": 1, "text": "said to weigh 4820 kg", "readers": [{"net_kg": "4820"}, {"net_kg": "4820"}]}], "ranks": {"net_kg": ["packing_list", "bill_of_lading", "invoice"], "value": ["invoice"]}}

Output
{"net_kg": {"against": ["bill_of_lading", "invoice"], "from": "packing_list", "value": "4280"}, "value": {"against": [], "from": "invoice", "value": "12400"}}
```

Wazan akeli packing list se aata hai, jabki do papers 4820 kehte hain. Wo `against` mein likhe hain, taaki clerk supplier se pooch sake.

## Samasya samjho

- `from` ke saath value `None` ka matlab hai "faisla ye paper karega, par ise khud padho".
- Radd ho chuke revision ki koi baat nahi chalti, khaali jagah bharne ke liye bhi nahi.
- Saboot rank se pehle aata hai: jo value paper mein kahin nahi, wo kabhi kahi hi nahi gayi.

> **Note:** Rank customer ka hai. Use aisi table mein rakho jise broker padh aur badal sake, code mein nahi.

## Hal tak pahuncho

### Example 1: torn paper wala field

Rank hai certificate, invoice. Certificate mein ek reader ko `Korea` mila aur doosre ko `South Korea`, aur dono uske text mein hain. Invoice `South Korea` kehta hai. Faisla certificate ka hai, par wo torn hai: value `None`, from certificate, against koi nahi.

**Kyun ye example?** Mann karta hai ki invoice se kaam chala lein. Par tab form ka origin aise paper se aata hai jise port uske liye maanta hi nahi.

### Brute force

Ek table bharo ki har kind ka paper har field ke baare mein kya kehta hai, har jagah shabdon ki list mila kar, aur phir har rank ke saath table padho. Sahi hai, par isme wo bhi nikalta hai jo kisi ne poocha nahi.

### Optimal

Pehle har kind ka sabse naya paper rakho. Phir ek chhota function kind aur field ke liye saabit values ka set deta hai: khaali matlab chup, ek matlab jawab, do matlab torn. Rank par chalo, khaali sets hatao, aur jo pehla bacha wahi faisla karta hai. Baad ka jo set uske barabar nahi wo against hai.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + f · k) text searches per case, k kinds in a rank hai aur extra space O(p) hai.

Aam galti: Vote ginna. Bill of lading aksar invoice dekh kar type hota hai, isliye uska vote wahi vote do baar hai.

**Kaunsa source maana jaayega, ye unke alag bolne se pehle tay rakho.**

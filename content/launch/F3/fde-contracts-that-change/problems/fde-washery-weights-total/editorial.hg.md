## Samasya

**Jo wazan padhe ja sakein unhe jodo, aur jo na padhe ja sakein unke wagon ka naam do.**

```text
Input
1
{"limit": 81000, "wagons": [{"no": "BX-10", "kg": 58200}, {"no": "BX-11", "kg": "81500"}, {"no": "BX-12", "kg": "300"}]}

Output
{"over": ["BX-11"], "total": 140000, "unread": []}
```

Sample 1 ke teen wazan 140000 kg dete hain, jabki unme se do text hain. Ek limit se upar hai.

## Samasya samjho

- Digits ka text, comma aur bahar ke space ke saath bhi, ek wazan hai.
- `true` wazan nahi hai, chahe Python use number 1 maanta ho.
- Jo wazan na padha jaaye use report karo, andaaza mat lagao.

> **Note:** Unread wagon ki list railway ko bhi bhejo. Naye software wale do weighbridge se hi zyada tar baat samajh aa jaayegi.

## Hal tak pahuncho

### Example 1: teen wagon wali raat, limit 60000

Wazan hain `"60,000"`, `61000` aur `"NA"`. Pehla 60000 banta hai, jo limit se zyada nahi. Doosra zyada hai. Teesra `unread` mein jaata hai. Total 121000 hai.

**Kyun ye example?** Isme har tarah ka ek wazan hai: theek, zyada, aur na padha gaya.

### Brute force

Padhe ja sakne wale roop ko pattern mein likho, wagon ko do dher mein baanto, phir pehle dher mein jodo aur compare karo. Wagon ek se zyada baar dekhe jaate hain, par 60 wagon ke liye koi dikkat nahi.

### Optimal

Poora faisla ek helper mein rakho jo number ya `None` lautaye. Tab loop mein teen saaf case hain, aur har wagon ek baar dekha jaata hai. Wazan ka naya roop aaye to sirf helper badlega.

## Code likho

Input padho, `weigh` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) per night hai aur extra space O(w) hai.

Aam galti: Har error pakadkar 0 le lena. Job phir hara dikhta hai, freight ka bill chhota banta hai, aur kisi ko pata nahi ki kaunse wagon usme nahi hain.

**Kya lena hai isme sakht raho, aur kya mana kiya ye zor se batao.**

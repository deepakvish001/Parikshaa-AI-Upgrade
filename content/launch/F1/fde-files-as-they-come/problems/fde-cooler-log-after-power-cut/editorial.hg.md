## Samasya

**Jis log mein kuch lines kat gayi hain usse har poora record bachao, aur batao ki kaunsi lines insaan ko dekhni chahiye.**

```text
Input
1
{"text": "{\"id\": 71, \"litres\": 640, \"temp\": {\"top\": 4}}\n{\"id\": 72, \"litres\": 6\n{\"id\": 73, \"litres\": 655}\n"}

Output
{"damaged": [2], "records": [{"id": 71, "litres": 640, "temp": {"top": 4}}, {"id": 73, "litres": 655}]}
```

Lines 1 aur 3 `id` wale poore objects hain. Line 2 object shuru karti hai aur kabhi khatam nahi karti, isliye usse koi record nahi milta aur uska number bataya jaata hai.

## Samasya samjho

- Jo line parse nahi hoti wo bina data ki line nahi hoti.
- Kate hue record ke andar ka object poora ho sakta hai. Sirf `id` batati hai ki wo record nahi hai.
- Line numbers saari lines ginte hain, warna file mein wo jagah koi nahi dhoondh paayega.

> **Note:** Damaged lines ki list centre ko wapas bhejo. Har din wahi cooler ho to plug kharaab hai, code nahi.

## Hal tak pahuncho

### Example 1: ek tukde aur ek record wali line

Line `{"id": 5, "x{"id": 6}` hai. Jagah 0 par koi poora object shuru nahi hota, isliye aage badhte hain aur line damaged hai. Doosre `{` par object `{"id": 6}` poora hai. Usme `id` hai, wo save hota hai, aur jagah uske peeche kood jaati hai, yaani ant par.

**Kyun ye example?** Isse dikhta hai ki ek hi line record bhi deti hai aur damage ka note bhi.

### Brute force

Har `{` se baad ka har `}` aazmao aur beech ke tukde ka faisla `json.loads` par chhodo. Koi khaas method nahi chahiye, par wahi text baar baar parse hota hai.

### Optimal

`raw_decode` di hui jagah se ek value padhta hai aur uske peeche ki jagah lautata hai. Line par chalo: `{` par use aazmao. `id` wala poora object save hota hai. Baaki jo bhi space nahi hai wo line par nishaan lagata hai. Poore object ke baad uske ant par jao, warna ek character aage.

## Code likho

Input padho, `read_log` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b · l) per line with b brackets and length l hai aur extra space O(l) hai.

Aam galti: `json.loads` ke aas paas `except: continue` likhna. Import kabhi fail nahi hota, report hari rehti hai, aur har baar bijli jaane par gaon ka ek record zyada khota hai.

**Line tooti ho to poocho ki us par ab bhi kya poora hai.**

## Samasya

**Raat ki list ke saath chalna, par kisi tooti list ko site ke guards hatane na dena.**

```text
Input
1
{"few": 1, "percent": 20, "workers": {"G1": "Port", "G2": "Port", "G3": "Port", "G4": "Port", "G5": "Port"}, "nights": [{"list": {"G1": "Port", "G2": "Port", "G3": "Port", "G4": "Port"}, "approved": []}, {"list": {"G1": "Port", "G9": "Port"}, "approved": []}]}

Output
{"nights": [{"held": {}, "removed": ["G5"]}, {"held": {"Port": ["G2", "G3", "G4"]}, "removed": []}], "workers": {"G1": "Port", "G2": "Port", "G3": "Port", "G4": "Port", "G9": "Port"}}
```

Ek missing guard normal hai aur hataya jaata hai. Chaar mein se teen normal nahi, isliye wo held hain.

## Samasya samjho

- Jodna nuksaan nahi karta, hatana karta hai, isliye check sirf hatane par hai.
- Limit har site ki alag hai: poori chhoti site chhote se total mein gayab ho sakti hai.
- Approval naamon ki list ke liye hai, site ke liye nahi.

> **Note:** Agency ko usi raat batao, naamon aur ginti wale message se. Jis hold ka kisi ko pata na chale wo dheemi leak hai: jo log sach mein chale gaye unke pass chalte rehte hain.

## Hal tak pahuncho

### Example 1: haan jo usse kharab list ke saath aati hai

Kal raat chhe mein se teen held the, aur aaj agency haan kehti hai. Aaj raat teen mein se ek wapas hai, aur do aur gayab hain. Haan wale jo do naam ab bhi gayab hain wo hataye jaate hain. Naye do site ka ek tihai hain, isliye wo held hain.

**Kyun ye example?** Haan jab kahi gayi tab sahi thi, aur aaj raat ke naamon ke liye galat hoti.

### Brute force

Har guard ka alag faisla karo aur uske liye site phir se gino. Jawab sahi hai, par hazaaron guards ho to wahi site hazaaron baar gini jaati hai.

### Optimal

Kuch bhi likhne se pehle ek hi pass mein missing naam aur har site ka size jama karo. Har site par haan wale naam alag karo, baaki ko `few` aur `percent` se milao, aur unhe ek saath hatao ya roko. Phir aaj ki list book mein likho.

## Code likho

Input padho, `run_night` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(guards) per night hai aur extra space O(guards) hai.

Aam galti: "approved" ko "aaj raat is site ka check band" samajhna. Export aaj aur buri tarah toote to sab chale jaayenge.

**Naamon ko approve karo, switch ko nahi.**

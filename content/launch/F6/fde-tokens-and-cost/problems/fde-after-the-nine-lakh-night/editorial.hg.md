## Samasya

**Har din ke kharche par nazar rakho: soft line par ek message, aur aisi koi call nahi jo hard line paar kar sake.**

```text
Input
1
{"soft": 800, "hard": 1000, "events": [["ask", "2027-03-01", 300], ["cost", "2027-03-01", 250], ["ask", "2027-03-01", 700], ["cost", "2027-03-01", 600], ["ask", "2027-03-01", 200], ["ask", "2027-03-01", 210]]}

Output
{"allowed": [true, true, false, false], "told": [["warn", "2027-03-01", 850], ["stop", "2027-03-01", 850]]}
```

Total 850 ho jaata hai, 800 se upar, isliye ek warning jaati hai. Phir 200 tak ki call 1050 tak pahunch sakti thi, isliye roki jaati hai.

## Samasya samjho

- Check call se pehle hota hai, kyunki kharch hua paisa wapas nahi aata.
- Check sabse bure kharche se hota hai, kyunki jawab kitna lamba hoga ye abhi kisi ko pata nahi.
- Har kharcha us din ka hai jab uski call shuru hui thi.

> **Note:** `worst` input ki lambai aur output tokens ki limit se nikalta hai. Output par limit na ho to worst case bhi nahi hai, aur hard stop bhi nahi.

## Hal tak pahuncho

### Example 1: maths test se pehle ki shaam

Soft 80, hard 100. 50 aur 35 ke kharche total ko 85 karte hain, aur doosre par warning jaati hai. 20 tak ki call roki jaati hai, stop message ke saath. 15 tak ki call theek baith jaati hai.

**Kyun ye example?** Ismein ek call rukti hai aur turant baad ek chhoti call nikal jaati hai.

### Brute force

Har kharcha list mein rakho aur har sawaal par us din ke kharche jodo. Jawab sahi hai, par busy din mein har bachche ke liye list dobara padhi jaati hai.

### Optimal

Dict mein har din ka ek total rakho aur set mein bheje ja chuke messages. `spent` jodta hai aur soft line se milata hai. `allow` worst case jodkar hard line se milata hai. Har event ek kadam hai.

## Code likho

Ek `SpendGuard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per event hai aur extra space O(d) hai.

Aam galti: Nayi date dikhte hi ek counter ko zero kar dena. Aadhi raat ke baad aane wala pehla kharcha phir galat din mein jaata hai, aur dono din galat ho jaate hain.

**Warning us par do jo kharch ho chuka, aur roko us par jo kharch ho sakta hai.**

## Samasya

**Logon ke sudhaar ko aise rules mein badlo jo itne chhote hon ki khatra na ho.**

```text
Input
1
{"habits": ["origin"], "proof": 2, "events": [{"show": {"id": "P1", "supplier": "Luma", "fields": {"origin": "TPE"}}}, {"fix": {"id": "P1", "field": "origin", "value": "Taiwan"}}, {"show": {"id": "P2", "supplier": "Luma", "fields": {"origin": "TPE"}}}, {"fix": {"id": "P2", "field": "origin", "value": "Taiwan"}}, {"show": {"id": "P3", "supplier": "Luma", "fields": {"origin": "TPE"}}}, {"show": {"id": "P1", "supplier": "Luma", "fields": {"origin": "TPF"}}}]}

Output
[{"origin": {"by": "model", "value": "TPE"}}, {"origin": {"by": "model", "value": "TPE"}}, {"origin": {"by": "habit", "value": "Taiwan"}}, {"origin": {"by": "person", "value": "Taiwan"}}]
```

Teesre paper ko ab sudhaar nahi chahiye, aur `P1` ka doosri baar kharab padha jaana insaan ka faisla nahi badal sakta.

## Samasya samjho

- Fix ke do kaam hain: apne paper ka faisla, aur doosron ke liye ek vote.
- Ek paper ka har field ke liye ek vote hai, aur wo badla ja sakta hai.
- `by` clerk ko batata hai ki value kyun aayi. Uske bina koi galat rule dhoondh nahi paata.

> **Note:** Rule purana ho sakta hai, jaise supplier apna form badal de. Tab naye fixes apne aap use hara dete hain.

## Hal tak pahuncho

### Example 1: vote jo badalta hai

Proof 1 hai. Papers A aur B dono `C/T` padhe gaye aur `carton` aur `case` mein fix hue. Sabse naya `case` hai, isliye C `case` dikhata hai. Ab koi A ko phir fix karta hai, `case` mein. Uska purana vote gaya, `case` ke do papers, `carton` ka koi nahi.

**Kyun ye example?** Isme dikhta hai ki rule ko alag se store nahi karna chahiye: wo un fixes se nikalta hai jo abhi gine jaate hain.

### Brute force

Sirf log rakho aur har dikhaye gaye paper ke liye use shuru se chalao. Sochna aasaan hai aur jawab sahi hain, par har paper par poori history ka kharch lagta hai.

### Optimal

Har paper ke liye rakho ki model ne aakhri baar kya padha, aur fixes ka ek dict jiski key paper aur field hai. Naya fix purane ko nikaal kar phir daala jaata hai, isliye dict time ke kram mein rehta hai. Paper dikhate waqt usi supplier, field aur text ke fixes ki values gino, aur kaafi papers wali sabse achhi lo.

## Code likho

Ek `Memory` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) per shown field and O(1) per fix, f fixes that count hai aur extra space O(p + f) hai.

Aam galti: "Screen ki value nayi value ban jaaye" store karna. Pehli yaad ki hui value ke baad screen wo nahi dikhati jo supplier likhta hai, aur rules ek doosre se judne lagte hain.

**Us se seekho jo padha gaya, us se nahi jo tumne dikhaya.**

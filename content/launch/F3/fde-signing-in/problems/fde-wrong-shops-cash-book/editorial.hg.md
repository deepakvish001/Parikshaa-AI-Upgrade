## Samasya

**Kai clients ke tokens aise rakho ki kisi client ko kabhi doosre ka ledger na dikhe.**

```text
Input
1
{"clients": [{"id": "C104", "name": "Kavita Stationers"}, {"id": "C7", "name": "Lotus Cement"}], "life": 600, "needs": {"/cash-book": "read"}, "opens": {}, "mixed": {}, "events": [{"at": 0, "do": "fetch", "client": 0, "scope": "read", "path": "/cash-book"}, {"at": 5, "do": "fetch", "client": 1, "scope": "read", "path": "/cash-book"}, {"at": 9, "do": "fetch", "client": 0, "scope": "read", "path": "/cash-book"}, {"at": 20, "do": "drop", "client": 0}, {"at": 21, "do": "fetch", "client": 0, "scope": "read", "path": "/cash-book"}]}

Output
{"calls": 5, "results": ["/cash-book of C104", "/cash-book of C7", "/cash-book of C104", "/cash-book of C104"], "signins": 3}
```

`C104` aur `C7` apna apna sign in karte hain. Band hue token se ek aur sign in aur ek aur call lagti hai, isliye 3 aur 5.

## Samasya samjho

- `opens` aur `mixed` doosron ki galtiyan hain. Ye hoti hain, aur unhe pakadne ki aakhri jagah desk hai.
- `signins` aur `calls` print hote hain, isliye jo desk darr se koi token rakhta hi nahi, wo bhi galat hai.
- `"wrong client"` dobara poochne se theek nahi hota.

> **Note:** Asli firm mein "wrong client" ki khabar turant kisi insaan tak bhi jaani chahiye: kisi ne galat dukaan ke liye "Allow" dabaya hai.

## Hal tak pahuncho

### Example 1: Sharma Traders naam ke do clients, `C1` aur `C10`

`C1` padhta hai, aur uska token (`C1`, `read`) ke neeche rakha jaata hai. `C10` padhta hai: (`C10`, `read`) ke neeche kuch nahi, isliye wo sign in karta hai. Naam ke neeche rakhte to `C10` ko `C1` ki rows mil jaati.

**Kyun ye example?** Ye galti chupchaap hoti hai: status `200`, sahi dikhti rows, galat dukaan.

### Brute force

Har sign in ko diary mein likho, aur poori diary mein wo line dhoondho jismein client same, scope same aur zindagi kaafi ho. Sahi hai, par har fetch poora din padhta hai.

### Optimal

(ID, scope) ke pair wali dict line turant de deti hai. Ek helper token deta hai ya wajah ki token kyun nahi, aur `fetch` use zyada se zyada do baar bulata hai. Do comparisons do darwaazon par khade hain: rakhne se pehle sign in ka `client`, lautane se pehle jawab ka `client`.

## Code likho

Ek `LedgerDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e) per case, and O(kept tokens) for a leave hai aur extra space O(clients · scopes) hai.

Aam galti: Sirf pehla darwaaza dekhna. Jab service khud do ledger mila de, tab sirf rows ki jaanch kaam aati hai.

**Key batati hai token kiska hai; jawab batata hai data kiska hai; dono dekho.**

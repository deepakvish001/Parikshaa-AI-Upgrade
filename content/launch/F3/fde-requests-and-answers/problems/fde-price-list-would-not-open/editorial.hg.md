## Samasya

**"Not valid JSON" ki jagah ek chhote record mein batao ki sach mein kya aaya.**

```text
Input
4
{"body": "{\"flats\": [{\"unit\": \"A-704\", \"price\": 690000000}]}", "length": 50}
{"body": "<html><head><TITLE>Please\n sign in</TITLE></head></html>", "length": null}
{"body": "[{\"unit\": \"A-7", "length": 9120}
{"body": " \n", "length": 2}

Output
{"data": {"flats": [{"price": 690000000, "unit": "A-704"}]}, "kind": "data"}
{"kind": "page", "title": "Please sign in"}
{"got": 14, "kind": "cut", "of": 9120}
{"kind": "empty"}
```

Chaaron jawab alag logon ka kaam hain: kisi ka nahi, login naya karne wale ka, network dekhne wale ka, aur list bharne wale ka.

## Samasya samjho

- `length` bytes ginta hai, aur UTF-8 mein Hindi ka ek nishaan teen bytes ka hota hai.
- `\ufeff` mark zyadatar editors mein dikhta nahi, par `json.loads` use mana kar deta hai.
- Sahi JSON hona price list hona nahi hai: `null` aur `42` bhi sahi JSON hain.

> **Note:** Sirf shuru ke characters rakho. Ticket mein poora toota jawab daaloge to buyers ka data bhi saath chala jaayega.

## Hal tak pahuncho

### Example 1: purane gateway ki ek list

Body mein mark hai, phir quotes ke saath `"[7]"`, kul 8 bytes, aur `length` 8 hai. Kuch kata nahi. Mark hatane ke baad wo `<` se shuru nahi hoti. Pehli baar kholne par text `[7]` milta hai, doosri baar list: `data`.

**Kyun ye example?** Ek chhoti body mein teen jaal ek saath hain, aur unmein se koi error nahi hai.

### Brute force

Title ke liye pattern lagao aur bytes ek ek nishaan karke gino. Jawab wahi aate hain aur jaanch ke liye achha hai, par galti ki jagah zyada hai.

### Optimal

Niyam diye hue kram mein jaldi wale return ki tarah likho. Bytes ginne ke liye ek baar encode karo. Ek baar saaf karo. Phir zyada se zyada do round mein JSON kholo, aur jaise hi value na object, na list, na text ho, loop chhod do.

## Code likho

Input padho, `open_answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `len(body)` ko bataye hue length se milana. English naamon ke saath mahino chalta hai; pehla Hindi project naam aate hi poori list kati hui lagti hai.

**Ye mat kaho ki fail hua; ye kaho ki kya aaya.**

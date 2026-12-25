## Samasya

**Har kit ka theek ek owner kaise rakhein, aur bina copy kiye aage kaise dein?**

```text
Input    Output
3 4      50 50 1
1 1 50   -1 50 1
2 1 2    -1 50 1
2 1 2    -1 -1 1
3 2
```

Kit 50 seat 1 se seat 2 par jaati hai. Agla shift seat 1 ko khaali paata hai aur kuch nahi karta. Bahar lene se sirf owner badalta hai, to ek kit abhi zinda hai.

## Samasya samjho

- `Kit::alive` dikhata hai ki kit der se, jaldi destroy hui ya do baar bani.
- Repair box ki kit zinda hai, chahe koi seat use na dikhaye.

> **Note:** khaali seat se shift kuch destroy nahi karna chahiye.

## Hal tak pahuncho

### Example 1: bhari seat par bhari seat

Seat 1 par kit 3 aur seat 2 par kit 4 hai. 1 se 2 shift karo: kit 4 ka owner chala jaata hai aur wo destroy hoti hai, seat 2 kit 3 ki owner hai, seat 1 khaali. Ek kit zinda hai.

**Kyun ye example?** ye dikhata hai ki bhare owner par move karne se wahan ki cheez destroy hoti hai.

### Brute force

Array mein raw `Kit*` rakho aur har overwrite se pehle `delete` likho. Tab tak chalta hai jab tak har jagah yaad rahe, aur ek bhoola `delete` kit leak karta hai.

### Optimal

`n + 1` slots wala `vector<unique_ptr<Kit>>` poora hisaab khud rakhta hai. `make_unique` nayi kit rakhta hai aur purani destroy hoti hai. `std::move` kit aage deta hai aur source khaali chhodta hai. `takeOut` moved pointer return karta hai, to caller owner ban jaata hai. Sirf khaali `from` check karna padta hai, kyunki khaali pointer move karne se bhi target ki kit destroy ho jaati hai.

## Code likho

Ek `LabBench` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: khaali seat ko bhari seat par move karke wahan ki kit kho dena.

**Owner ek hai: use copy nahi, move karte hain.**

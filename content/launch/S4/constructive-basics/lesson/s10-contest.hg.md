Ye nishaan batate hain ki problem ek construction hai:

- Output ek cheez hai: "ek array print karo", "ek string print karo", "koi bhi permutation output karo".
- Statement kehta hai **"agar kai jawab hain, to unme se koi bhi print karo"**, ya **"impossible ho to -1 print karo"**.
- n bada hai, 10^5 ya zyaada, to search bekaar hai, par property test karna aasaan hai.
- Sample jawab ajeeb ya haath se bane lagte hain, kisi formula ke output jaise nahi.

Pehle 10 minute ka plan:

1. n = 1 se 5 kaagaz par hal karo, ya ek 10 line ka brute force likho.
2. -1 ka invariant dhoondho: parity, sum ki seema ya ek ginti. Ise chhote cases par test karo.
3. Tukde chuno: shift, reverse, zig-zag, alternating, pairing, reversed tail ke saath sorted prefix.
4. Builder aur checker likho, aur `#ifdef LOCAL` ya `java -ea` ke neeche kuch sau tak ke har n ko stress karo.
5. Tabhi submit karo jab stress loop "all ok" print kare.

Agar koi pattern nahi dikhta, to n ka jawab n − 1 ya n − 2 ke jawab se banao. Kai constructions ek baar me 1 ya 2 numbers jodti hain aur property bachaaye rakhti hain: ye induction hai, aur iska proof wahi step hai.

Interviews me pure construction kam poochha jaata hai, par jab poochha jaata hai, to wo yahi 3 cheezein sunna chahte hain: chhote cases, -1 ki wajah, aur tum ise kaise test karoge.

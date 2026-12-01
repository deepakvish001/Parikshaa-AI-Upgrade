**C++:**

- `string` mutable hai. `s[i] = 'x'`, `swap(s[i], s[j])` aur `s.resize(w)` use in place badalte hain, to in-place kaam ko copy nahi chahiye.
- Anagram key: `string k = w; sort(k.begin(), k.end());` ek **copy** sort karta hai. Khud `w` ko sort karna wo shabd badal deta hai jo tum print karna chahte the. Count key ke liye 26 counts se string banao, beech me letter ya `#` rakhkar.
- `unordered_map<string, vector<string>>` key se group karta hai; agar output order maayne rakhta hai to alag `order` vector rakho.
- `stoi(t)` bina digits ke `invalid_argument` aur overflow par `out_of_range` throw karta hai, par "12x" ke liye 12 deta hai. `stoi(t, &pos)` use karo aur `pos == t.size()` jaancho. `stoll` 64-bit wala version hai.
- `getline(cin, line)` line ko uske spaces ke saath padhta hai. `cin >> n` ke baad us line ka baaki hissa abhi bhi intezaar me hai: use chhodne ke liye ek baar `getline` bulao.
- `s.substr(i, len)` length leta hai, end index nahi.

**Java:**

- `String` immutable hai. `s.charAt(i)` padhta hai; likhne ka koi tareeka nahi. In-place kaam ke liye ek baar copy karo: `char[] a = s.toCharArray();` aur nateeja `new String(a, 0, w)` se banao.
- Anagram key: `char[]` sort karo aur `new String(chars)` use karo, ya `Arrays.toString(count)` use karo, jo `[1, 0, 2, …]` jaisa text deta hai jisme separators pehle se hain. Khud `int[]` ko kabhi map key mat banao: arrays identity se compare hote hain, to 2 barabar arrays 2 alag keys hain.
- `Integer.parseInt` overflow, "12x" aur "" par `NumberFormatException` throw karta hai. `Long.parseLong` 64-bit wala version hai.
- `s.substring(i, j)` end index leta hai, length nahi. `split(",")` aakhir ke khaali tukde gira deta hai.
- Loop me `+=` se string banana use har baar copy karta hai: O(n²). `StringBuilder` use karo.

**Dono:** 2 strings ko unke text se C++ me `==` se par Java me `equals` se compare karo; Java strings par `==` references compare karta hai aur same text ke liye bhi `false` keh sakta hai.

> **Note:** `String` keys wala Java `HashMap` aur C++ `unordered_map<string, …>` dono poori key ko hash karte hain, to 1 lookup O(L) leta hai, O(1) nahi. Length L ke n shabdon ke saath grouping keys banane ke upar O(n · L) hai.

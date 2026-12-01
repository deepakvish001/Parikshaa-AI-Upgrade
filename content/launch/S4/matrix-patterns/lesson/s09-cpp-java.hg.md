**C++:**

- `swap(a[i][j], a[j][i])` 2 cells swap karta hai. Transpose me `j > i` rakho, warna har pair waapas swap ho jaata hai.
- `reverse(row.begin(), row.end())` ek row reverse karta hai. `vector<vector<int>>` par `reverse(a.begin(), a.end())` rows ka kram reverse karta hai. Ye poori rows swap karta hai, aur 2 vectors ka swap O(1) hai: sirf unke andar ke pointers hilte hain.
- `vector<vector<int>> a(n, vector<int>(m))` ek n × m grid banata hai; `a == b` do grids compare karta hai.

**Java:**

- `int[][]` row references ka array hai. 2 rows swap karna sasta hai: tum 2 references swap karte ho, `int[] t = a[l]; a[l] = a[r]; a[r] = t;`. Koi number copy nahi hota.
- `a.clone()` sirf row references copy karta hai, to dono grids apni rows share karte hain. Har row copy karo: `b[i] = a[i].clone()`.
- Grids ko `Arrays.deepEquals(a, b)` se compare karo. `a.equals(b)` aur `Arrays.equals(a, b)` sirf references compare karte hain.
- Boundary loops me off-by-one ka dhyaan rakho: `i <= bottom` inclusive hai, aur upar jaane wala loop `i >= top` hai.

> **Note:** Rows ki ginti Java me `a.length` aur C++ me `a.size()` hai; columns ki ginti `a[0].length` ya `a[0].size()`. Inhe mila dena sirf un grids par fail hota hai jo square nahi hain, to hamesha ek aisa grid jaancho.

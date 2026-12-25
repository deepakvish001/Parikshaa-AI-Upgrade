## Samasya

**Kaunsa function rows ki list ka doosra naam, shallow copy ya full copy deta hai?**

```text
Input            Output
2 outer 2        no
2 1 2            2
1 7              [1,9][7]
copy set 1 2 9   [1,9][7][4]
copy row 4
```

Sample 1 mein copy bahar ki nayi list hai, isliye dono sheets ek object nahi hain, par dono rows wahi lists hain. Row 1 mein likha 9 dono se dikhta hai, jabki nayi row sirf copy ki hai.

## Samasya samjho

- List apne andar doosri lists nahi rakhti; wo unke references rakhti hai.
- Shared rows ki ginti 0 tabhi hoti hai jab har row copy hui ho.
- `set` aur `add` row ko usi jagah badalte hain; `swap` bahar ki list mein doosri row rakhta hai.

> **Note:** full copy ke liye `copy.deepcopy` bhi chalta hai, kisi bhi depth par.

## Hal tak pahuncho

### Example 1: ek shared row

Maano `a = [[3]]` aur `b = list(a)`. Bahar ki do lists hain aur row ek. `b[0].append(8)` ke baad dono `[[3,8]]` dikhate hain. `b[0] = [1]` ke baad sirf `b` badalta hai, kyunki `b` ki bahar wali list ab doosri row ko point karti hai aur `a` abhi bhi purani ko.

**Kyun ye example?** isse object badalne aur kahin aur point karne ka farak dikhta hai.

### Brute force

Har nayi list loop aur `append` se banao. Sahi hai aur cost bhi wahi hai, par lamba hai aur jahan nayi row chahiye thi wahan purani row append karna aasaan hai.

### Optimal

Poocho ki kaunsa level naya hona chahiye. `same` ke liye koi nahi, to `sheet` return karo. `outer` ke liye sirf bahar ki list, to `list(sheet)` ya `sheet[:]`. `full` ke liye bahar ki list aur har row, to `list(row)` ki list banao. Numbers ko copy nahi chahiye kyunki number usi jagah badla hi nahi ja sakta.

## Code likho

Input padho, `make_copy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * k) hai aur extra space O(n * k) hai.

Aam galti: ye maan lena ki `sheet[:]` rows ko bacha leta hai; wo sirf pehla level copy karta hai.

**Levels gino aur har wo level copy karo jo private hona chahiye.**

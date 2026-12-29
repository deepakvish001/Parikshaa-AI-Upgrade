## Idea

Do systems alag-alag bade hue, isliye ek hi jagah ke do naam hain. Unhe jodne wali cheez dono me se koi system nahi, balki **map** hai: ek list jo koi insaan haath se sambhalta hai. Aur haath se sambhali list kabhi poori nahi hoti. Isliye achha adapter do kaam karta hai: translate karta hai, aur jo translate nahi ho paaya wo saaf bolta hai.

## Ek-ek kadam

**1. Dono taraf se dekho.** Ek cinema ke liye hum apne code se outlets tak jaate hain. Poore din ke liye outlet se apne code tak. Pehli disha me kai results aa sakte hain, isliye `filter` chahiye, `find` nahi:

```js
const outletsOf = (cinema) => idMap.filter((row) => row.cinema === cinema).map((row) => row.outlet);
```

`find` ek counter wale har cinema ke liye chalta hai. Indore ke liye wo kam dikhata hai, aur figure theek-thaak lagta hai, isliye koi poochhta nahi.

**2. Teen alag "kuch nahi".** Aisa cinema hi nahi, to address galat hai, `404`. Map me cinema ki line nahi, to kaam adhoora hai, `409` aur ek sentence jo batata hai kaun sa. Juda hua cinema jisne kuch nahi becha, wo sach me `0` hai. Teeno `0` hote to Mrs Pathak Ujjain phone karke staff ko daantti.

**3. Bacha hua mat khoo.** Group karne ke baad poochho ki kya bach gaya. Outlet `0502` ne 420 rupaye kamaye aur koi line nahi batati ki wo kahan hai. `unknownOutlets` me wo kal ki call ka sawaal hai; chupchaap hata diya to mahine ke hisaab me farak hai.

**4. Jo number asal me naam hai use chhedo mat.** Outlet numbers ko koi jodta nahi. `Number("0417")` se do outlets ek ho jaate hain, aur doosre sheher ki dukaan ki sales Indore me aa jaati hai.

## Aam galtiyan

- Jis map me cinema do baar hai us par `idMap.find(...)`.
- `{cinema: outlet}` wala object banana: doosra outlet pehle ko mita deta hai.
- Jo cinema hai par juda nahi, us par `404` dena.

## Poora solution

[[code-tabs]]

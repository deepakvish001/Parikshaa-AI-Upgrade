## Samasya

**Door ke, badalte catalogue ke pages ko aise walk ke peeche chhupao jo ek baar mein ek item de.**

```text
Input      Output
9          bag
open 2     bag comb lamp end
put comb   1 2
put bag
put pen
put lamp
walk w 3
peek w
next w 4
asked
```

Page 1 `peek` padhta hai aur usse `bag` aur `comb` milte hain. `lamp` ke liye page 2 chahiye. Tab teen items mil chuke hain, isliye chautha `next()` bina page maange `end` deta hai.

## Samasya samjho

- Caller ko items dikhte hain; pages hain, ye sirf walk jaanta hai.
- Page mein samay lagta hai, isliye har page ki wajah chahiye: dene ko kuch nahi bacha, limit baaki hai, last page nahi tha.
- Page number ka matlab ek hi version ke andar hota hai. Badlaav ke baad page 3 par wo ho sakta hai jo page 2 par tha.

> **Note:** Jo iterator badlaav par andaza lagane ke bajaye ruk jaata hai, use fail-fast kehte hain.

## Hal tak pahuncho

### Example 1: chaar items ki list, ek page par do

Items a, b, c, d hain aur walk a aur b de chuka hai. Ab a hat jaata hai, to pages b c aur d hain. Page 2 naya version dikhata hai, aur walk `changed` kehta hai. `resume()` ke baad wo b c padhta hai, b ko chhodta hai kyunki wo b ke baad nahi, aur c deta hai.

**Kyun ye example?** Ginti se do items chhodne par b aur c dono chhoot jaate, aur c kho jaata.

### Brute force

Walk shuru hote hi har page padho aur list par chalo. 2000 items aur page par 1 ho to ye 2000 fetch hain, us caller ke liye jise teen items chahiye. Badlaav kabhi nahi dikhta.

### Optimal

Walk ek page aur apni jagah rakhta hai. Ek private method tab tak pages padhta hai jab tak dene ko kuch na ho, last page na aaya ho aur badlaav na ho. `peek()` uske nateeje ko shabd banata hai, aur `next()` sirf aage badhta hai. Pehla page version tay karta hai. `resume()` purane version ka sab kuch saaf karta hai, aur aakhri diya naam aur bache hue items ki ginti rakhta hai.

```text
   Catalogue ------ walk(limit) ------> CatalogueWalk
       |                                peek, next, resume
       |                                  | one page, place
       v                                  | version, last name
   «interface» Source <----- fetch -------+ items still allowed
   fetch(number)
       ^    \
       |     +---- returns ----> Page
   ShopSource                    items, version, last
   (the program's, counts the pages)
```

## Code likho

Ek `Catalogue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a step, one fetch for each page needed hai aur extra space O(size) for a walk hai.

Aam galti: Ek page khatam hote hi agla padh lena, ya ye jaanne ke liye ek page aur maangna ki kuch nahi bacha. Naam sahi aate hain, par page ki zaroorat nahi thi, aur badlaav bahut jaldi bata diya jaata hai.

**Jab maanga jaaye tab fetch karo, aur apni jagah naam se yaad rakho, number se nahi.**

## Idea

"Ye kisne badla?" hafton baad poochha jaata hai, jab kisi ko yaad nahi hota. History tabhi jawab de sakti hai jab badlaav ka **har** raasta ek line likhe, line sach bataye ki kaun tha, aur usme aur kuch na ho. Ek bhoola hua raasta baaki sab lines ko bekaar kar deta hai: tab "line nahi hai" ka matlab "kisi ne nahi" nahi rehta.

## Ek-ek kadam

**1. Ek hi darwaza.** Form aur sync dono wahi function bulate hain, aur customer sirf wahin badalta hai:

```js
db.changes.push({ at, who, customer: customer.id, field, from, to });
customer[field] = to;
```

Agle mahine koi import jodega. Is darwaze se aakar use apni lines mil jaayengi, bina unke baare me jaane.

**2. Pehle purani value.** `from` customer ke badalne se pehle padhna hai. Ulte kram me har line kehti hai ki number hamesha se naya wala hi tha.

**3. Insaan login se aata hai.** Form me `who=Omkar Bhide` koi bhi daal sakta hai. `req.person` server ne khud pata kiya hai.

**4. Sirf asli badlaav.** Page har save par teeno fields bhejta hai. Har ek ki line bane to ek sachcha badlaav sainkdon me doob jaayega. Saaf karke compare karo, warna number ki tarah aaya `9822041177` har raat phone "badal" deta hai.

**5. Program bhi ek "kaun" hai.** Is kahani me sync tha: workshop ki list ka purana number har raat wapas aa jaata tha. "Who" column me `Workshop sync` desk ka jhagda khatam kar deta hai.

**6. Customer aur line saath save hote hain.** `changeDb` dono ek saath likhta hai, isliye na bina line ka badlaav hota hai, na bina badlaav ki line.

## Aam galtiyan

- Lines sirf `at` se sort hoti hain: ek save ki lines ka time ek hi hai, aur unka kram phir ittefaq hai.
- Khaali city ke liye history me `null` ya kuch nahi dikhta. `(empty)` ek baat hai; khaali cell ek sawaal hai.
- History server par ek log file hai. Wo sachchi hai, par desk par koi use padh nahi sakta.

## Customer se kya kahoge

"Leena aur Omkar dono sahi the. Workshop ki ek purani list har raat number wapas likh deti hai. Wahan ek baar theek kar do, aur yahan dikhega ki wo tika hua hai."

## Poora solution

[[code-tabs]]

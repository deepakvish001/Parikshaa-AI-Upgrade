## Samasya

**Ek builder se kai poori reports banao, aise ki baad ki koi call unme se kisi ko badal na sake.**

```text
Input               Output
7                   select name, marks from exam where city = pune order by marks limit 5
column a name
limit a 5
order a marks
where a city pune
column a marks
build a toppers
show toppers
```

Builder har hissa uski jagah rakhta hai. Words ka kram sirf `text()` jaanta hai, isliye mile jule steps se bhi sahi query banti hai.

## Samasya samjho

- Builder badal sakta hai, report nahi. Isiliye wo do classes hain.
- List do seemayein paar karti hai: report ke andar, aur bahar caller tak.
- Saare hisse sirf `build()` dekhta hai, isliye limit aur order ka niyam wahin ka hai.

> **Note:** Jo object badal nahi sakta use `toBuilder()` se "badalte" hain: ek aur bana lete hain.

## Hal tak pahuncho

### Example 1: do class lists

fees par ek builder roll chunta hai aur pehli report banata hai. Phir wo city chunta hai aur doosri report banata hai. Pehli report abhi bhi `select roll from fees` kehti hai, doosri `select roll, city from fees`.

**Kyun ye example?** Pehli report city aane se pehle bani thi, aur use usi pal mein rehna hai.

### Brute force

Builder ki lists seedha report ko de do. Pehla test pass hota hai. Jaise hi builder aage chalta hai, har purani report naye columns bhi dikhane lagti hai.

### Optimal

`ReportQuery` ka constructor dono lists copy karta hai, aur `columns()` bhi copy return karta hai. Order aur limit akeli values hain, unhe zaroorat nahi. `toBuilder()` naye builder par public steps dohrata hai, isliye kuch share nahi hota. Iske baad calls ka koi bhi kram bani hui report ko chhed nahi sakta.

```text
                 build(): copies the parts
  QueryBuilder ---------------------------> ReportQuery
  (changes)    <--------------------------- (never changes)
  column, where     toBuilder(): a new      text()
  orderBy, limit    builder with copies     columns() -> a copy
      |
      +--> refused: a limit without an order
```

## Code likho

Ek `QueryBuilder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) for a call hai aur extra space O(p) for a report hai.

Aam galti: Sirf ek baar copy karna. Kai log `build()` mein lists copy karte hain aur phir `columns()` se andar ki list de dete hain, jisse koi bhi caller report mein likh sakta hai.

**Bana hua object apni lists kisi ke saath share nahi karta.**

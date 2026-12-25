Ek bus route highway par chalta hai, aur har stop apne kilometre mark se pehchana jaata hai. Saal bhar stops khulte aur band hote hain. Kilometre `x` par khada passenger apne aas paas ke stops jaanna chahta hai.

**Class `Route` likho** jismein ye functions hon.
- `void open(int km)` stop jodta hai; khule stop ko kholne se kuch nahi badalta.
- `void close(int km)` stop hataata hai; jo stop hai hi nahi use band karne se kuch nahi badalta.
- `int hereOrAhead(int x)` sabse chhota khula stop `≥ x` deta hai.
- `int ahead(int x)` sabse chhota khula stop `> x` deta hai.
- `int behind(int x)` sabse bada khula stop `< x` deta hai.

Aakhri teeno mein aisa stop na ho to `-1` return hota hai. Class ke aas paas ka program likha hua hai.

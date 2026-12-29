Highway ke stops (kilometre mark se pehchane jaate) khulte aur band hote hain, aur kilometre `x` wala passenger aas paas ke stops poochta hai.

**Class `Route` likho** jismein ye functions hon.
- `void open(int km)` stop jodta hai; khule stop ko kholne se kuch nahi badalta.
- `void close(int km)` stop hataata hai; jo stop hai hi nahi use band karne se kuch nahi badalta.
- `int hereOrAhead(int x)` sabse chhota khula stop `≥ x` deta hai.
- `int ahead(int x)` sabse chhota khula stop `> x` deta hai.
- `int behind(int x)` sabse bada khula stop `< x` deta hai.

Aakhri teeno mein aisa stop na ho to `-1` return hota hai. Class ke aas paas ka program likha hua hai.

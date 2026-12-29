> **From: Thomas Kurian, Kochi**
>
> For my niece's wedding I ordered a brass lamp on your site. I pressed **Order** once, I am sure of it, because the page took a moment and I waited. Two lamps came, in two boxes, and the courier wanted money for both!
>
> **Added by our office:** The warehouse says: "You sent two orders, half a second apart." Our own list has only one. Most buyers get one box. It happens on evenings when the line to the warehouse is bad.

**Find out why and repair it.** So an order goes:

`POST /carts/C-88/orders` with `{"gifts": [{"gift": "Brass lamp", "to": "Kochi"}]}` orders each gift from the warehouse, and answers `201` and `{"cart": "C-88", "orders": ["W-1"]}`, the warehouse's numbers in the order of the gifts.

- Each gift of a cart is one order at the warehouse, neither two nor none. Two equal lamps for one house are two gifts.
- If the warehouse is busy, or its answer does not come, we try again: three tries for a gift in all. If all three fail: `502` and `{"error": "The warehouse does not answer"}`.
- After a `502`, or when it heard nothing, the shop's page sends the same cart again, minutes later. What is ordered already is not ordered again; the answer is as if it had gone well at once.
- A cart keeps its number and its gifts. No gifts: `400`.

`warehouse.js` stands for the warehouse and tells its rules, `line.json` says when the line is bad. `GET /warehouse/orders` shows what will be packed. The server listens on `process.env.PORT`; package: `express`.

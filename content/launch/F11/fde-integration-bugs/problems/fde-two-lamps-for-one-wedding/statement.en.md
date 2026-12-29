**Find out why one order brings two parcels, and repair the server.**

Mr. Kurian pressed **Order** once for one brass lamp, and two came. The warehouse says: "You sent two orders, half a second apart." Our own list has only one. It happens when the line to the warehouse is bad.

**How an order goes**

`POST /carts/C-88/orders` with `{"gifts": [{"gift": "Brass lamp", "to": "Kochi"}]}` orders each gift from the warehouse. It answers `201` and `{"cart": "C-88", "orders": ["W-1"]}`, the warehouse's numbers in the order of the gifts.

1. Each gift of a cart is one order at the warehouse, neither two nor none. Two equal lamps for one house are two gifts.
2. If the warehouse is busy, or its answer does not come, we try again: three tries for a gift in all. If all three fail: `502` and `{"error": "The warehouse does not answer"}`.
3. After a `502`, or when it heard nothing, the shop's page sends the same cart again, minutes later. What is ordered already is not ordered again; the answer is as if it had gone well at once.
4. A cart keeps its number and its gifts. No gifts: `400`.

`warehouse.js` stands for the warehouse and tells its rules; `line.json` says when the line is bad. `GET /warehouse/orders` shows what will be packed. The server listens on `process.env.PORT`; package: `express`.

A library sticks one label on every book, such as `SCI-12-3`: the **section** (capital letters), the **rack** number and the **slot** number, joined by `-`. The helper must carry the books back in shelf order: by section (A to Z), then by rack number, then by slot number. Rack and slot are compared **as numbers**, so rack `2` comes before rack `10`.

**Write the function `shelf_order(labels)`.** It gets a list of labels (text) and returns the same labels as a list in shelf order. The labels are not changed, and equal labels all stay.

The program around the function reads the cases and prints the answers.

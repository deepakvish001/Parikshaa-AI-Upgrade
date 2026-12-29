**Find the total visits of every place that appears in a line, or contains such a place.** Return the places sorted by name in plain character (ASCII) order.

Places have dotted names. `science` is a section, `science.physics` is a rack inside it, and `science.physics.optics` is a shelf inside that rack. Each log line has a number of visits and the name of one place. A visit to a place also counts for **every place that contains it**: `4 science.physics` adds 4 to `science.physics` and 4 to `science`. The same name can appear in many lines.

Write the function `visitTotals(n, visits, names)` (in Python and C: `visit_totals`).

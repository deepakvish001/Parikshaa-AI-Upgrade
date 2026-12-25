The hostel prints labels for lockers. The printer puts extra `#` and `.` marks at the **start and end** of every label, in any mix. The warden also wants every `_` in the label to become `-`.

**Write the function `clean_label(label)`** that returns the clean label: remove all `#` and `.` from both ends, then turn each `_` into `-`. A `#` or `.` **in the middle** must stay. If nothing is left, return an empty string.

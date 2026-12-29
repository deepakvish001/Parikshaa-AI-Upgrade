The control room of the metro has no internet, by order. Harish carries the updates there on a USB stick. Once a file was copied only in part, and sixty machines started with half a fare table. Now your installer looks at the stick first.

**Write `read_stick(runs, bundles)`.** `runs` is the version that the machines run. Each bundle takes them from one exact version to a newer one, and is a dict:

- `name`;
- `manifest`, a **text** in JSON: `{"from": "5.1.0", "to": "5.2.0", "files": [{"path": "app.txt", "bytes": 8, "sha256": "…"}]}`;
- `phone`, the first 12 characters of the SHA-256 (in hex) of the manifest's text, exactly as it was packed. The office reads it out on the phone;
- `files`: what really lies in the bundle's folder on the stick, each path with its content as text.

All texts count as UTF-8. A bundle is **bad** for the first of these reasons that is true:

1. `"manifest"`: the text of the manifest does not fit `phone`. Do not trust anything in it, it may not even be JSON;
2. `"path"`: a path in the manifest starts with `/`, or one of its parts between the `/` is `..`. It would write outside the folder;
3. `"missing"`: a file of the manifest is not on the stick;
4. `"extra"`: a file is on the stick, but not in the manifest;
5. `"changed"`: the number of bytes or the SHA-256 of a file is not what the manifest says.

Then choose which bundles to install, one after the other, **only good ones**, each starting at the version that the one before has reached:

- reach the newest version possible (`5.10.0` is newer than `5.9.0`);
- among these, use the fewest bundles;
- if several lists are still left, take the one that comes first when the lists of names are compared in alphabetical order, first name by first name.

Return `{"bad": {name: reason}, "install": [names in order], "version": the version at the end}`. If nothing fits, `install` is empty and `version` is `runs`.
